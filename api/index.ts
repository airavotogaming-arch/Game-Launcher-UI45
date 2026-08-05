/**
 * Vercel serverless entry point — wraps the Express app.
 *
 * Vercel routes all /api/:path* requests here (via vercel.json rewrites).
 * Depending on runtime behaviour, req.url may arrive as the full original
 * path (/api/healthz) or the suffix only (/healthz).  We normalise it so
 * Express always sees the /api prefix it expects.
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import app from "../artifacts/api-server/src/app";

export default function handler(
  req: IncomingMessage,
  res: ServerResponse,
): void {
  // Ensure Express sees the /api prefix regardless of how Vercel sets req.url.
  if (req.url && !req.url.startsWith("/api")) {
    req.url = `/api${req.url}`;
  }
  app(req, res);
}
