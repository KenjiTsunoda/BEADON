import esbuild from "esbuild";

const isWatch = process.argv.includes("--watch");

const external = [
  "@minecraft/server",
  "@minecraft/server-ui",
  "@minecraft/server-admin",
  "@minecraft/server-gametest",
  "@minecraft/server-net",
];

/** @type {import("esbuild").BuildOptions} */
const buildOptions = {
  entryPoints: ["src/main.ts"],
  outfile: "BP/scripts/main.js",
  bundle: true,
  format: "esm",
  external,
  target: "es2020",
  sourcemap: false,
  minify: false,
};

if (isWatch) {
  const ctx = await esbuild.context(buildOptions);
  await ctx.watch();
  console.log("👀 Watching for changes...");
} else {
  await esbuild.build(buildOptions);
  console.log("✅ Build complete → BP/scripts/main.js");
}
