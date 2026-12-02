import { defineConfig } from "tsup";

// Bundles the API for Vercel. Workspace packages (@project8/*) export raw
// TypeScript, which Node can't execute from node_modules at runtime, so they
// are inlined into the bundle. Regular npm dependencies stay external.
export default defineConfig({
	entry: { index: "src/index.ts" },
	outDir: "dist",
	format: ["esm"],
	platform: "node",
	target: "node22",
	bundle: true,
	clean: true,
	sourcemap: true,
	noExternal: [/^@project8\//],
	outExtension: () => ({ js: ".mjs" }),
});
