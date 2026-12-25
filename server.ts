import "dotenv/config"; // must stay first: loads .env before anything reads process.env
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";

import { limiter } from "./server/middleware/rateLimit";
import { errorHandler } from "./server/middleware/error";
import studyRoutes from "./server/routes";
import { getModel, isGeminiConfigured } from "./server/services/gemini";

const isProduction = process.env.NODE_ENV === "production";
// In development the Express server embeds Vite, so keep the familiar browser
// URL at :5173. A standalone Vite process uses `npm run server` on :3000.
const PORT = Number(process.env.PORT || (isProduction ? 3000 : 5173));

const app = express();

// Vite's dev HMR injects an inline script, which helmet's default CSP blocks --
// so the CSP is only enforced in production.
app.use(helmet({ contentSecurityPolicy: isProduction ? undefined : false }));
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:3000,http://localhost:5173")
  .split(",").map((origin) => origin.trim()).filter(Boolean);
app.use(cors({ origin(origin, callback) {
  if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
  return callback(new Error("Origin is not allowed by CORS."));
} }));
app.use(morgan("dev"));
app.use(express.json({ limit: `${Number(process.env.MAX_UPLOAD_MB || 30) * 1.4 + 2}mb` }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// Rate-limit the API only (not the frontend assets Vite/static serve).
app.use("/api", limiter);

// API routes: /api/health, /api/study/{parse,analyze-material,chat,generate-tool}
app.use(studyRoutes);

// Unknown /api paths must be a JSON 404 -- otherwise the SPA fallback below
// answers them with index.html and a 200, which looks like a broken response.
app.use("/api", (req, res) => {
  res.status(404).json({ error: `No such API route: ${req.method} ${req.originalUrl}` });
});

async function startServer() {
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.use(errorHandler);

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Study Partner AI server running on http://localhost:${PORT}`);
    console.log(
      isGeminiConfigured()
        ? `Gemini API key found (model: ${getModel()}).`
        : "WARNING: GEMINI_API_KEY not found — add it to .env and restart. AI features will return an error until then."
    );
  });

  server.on("error", (err: NodeJS.ErrnoException) => {
    if (err.code === "EADDRINUSE") {
      console.error(`Port ${PORT} is already in use. Stop the other process (or old dev server) and try again.`);
    } else {
      console.error(err);
    }
    process.exit(1);
  });
}

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled promise rejection:", reason);
});

startServer();
