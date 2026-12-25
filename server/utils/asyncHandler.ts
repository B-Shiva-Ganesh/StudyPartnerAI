import type { Request, Response, NextFunction, RequestHandler } from "express";

// Lets route handlers be plain async functions that `throw` -- any error
// (including HttpError) is forwarded to the central error handler instead of
// every route repeating its own try/catch + res.status(500).
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>
): RequestHandler {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
}
