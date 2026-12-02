// Vercel entrypoint (detected before src/index.ts).
// Re-exports the bundled Hono app produced by `pnpm build` (tsup -> dist/).
// Local development still runs src/index.ts directly with Bun.
import app from "./dist/index.mjs";

export default app;
