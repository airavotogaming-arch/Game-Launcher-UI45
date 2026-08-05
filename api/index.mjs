/**
 * Vercel serverless entry point — wraps the pre-built Express app.
 *
 * The Express app is compiled by `pnpm --filter @workspace/api-server run build`
 * (which esbuild bundles src/app.ts → dist/app.mjs) so Vercel never needs to
 * TypeScript-compile any of the api-server source files.
 *
 * URL normalisation: Vercel may strip the /api prefix before calling this
 * function, so we re-add it so Express can match its routes correctly.
 */
import app from "../artifacts/api-server/dist/app.mjs";

export default function handler(req, res) {
  if (req.url && !req.url.startsWith("/api")) {
    req.url = `/api${req.url}`;
  }
  // Express.Application is a valid Node.js http.RequestListener at runtime.
  app(req, res);
}
