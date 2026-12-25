import rateLimit from "express-rate-limit";

// Mounted on /api only (see server.ts). It used to cover every request, which
// in dev includes every module Vite serves -- that would 429 the app itself.
export const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests — please wait a few minutes and try again." },
});
