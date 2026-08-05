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

// Express.Application implements http.RequestListener but Vercel's TS
// compiler doesn't always resolve the call signature through the type
// hierarchy.  The cast is safe — Express is a valid Node.js HTTP handler.
type HttpHandler = (req: IncomingMessage, res: ServerResponse) => void;

export default function handler(req: IncomingMessage, res: ServerResponse): void {
  if (req.url && !req.url.startsWith("/api")) {
    req.url = `/api${req.url}`;
  }
  (app as unknown as HttpHandler)(req, res);
}
