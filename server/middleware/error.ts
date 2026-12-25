import type { Request, Response, NextFunction } from "express";

// Every API error leaves the server in one shape: { error: "message" }.
// (`success`/`message` are kept so anything reading the old shape still works.)
export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  const status =
    typeof err?.status === "number"
      ? err.status
      : typeof err?.statusCode === "number"
        ? err.statusCode
        : 500;

  let message: string = err?.message || "Internal Server Error";
  if (err?.type === "entity.too.large") {
    message = "That file is too large to upload (limit is about 30 MB).";
  }

  if (status >= 500) {
    console.error(err);
  } else {
    console.warn(`${req.method} ${req.originalUrl} -> ${status}: ${message}`);
  }

  if (res.headersSent) return next(err);
  res.status(status).json({ success: false, error: message, message });
}
