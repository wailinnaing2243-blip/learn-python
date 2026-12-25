import { build } from "esbuild";
await build({
  entryPoints: [
    "runtime/javascript.js",
    "runtime/node.js",
    "runtime/react.js",
    "runtime/vue.js",
  ],
  bundle: true,
  minify: true,
  outdir: "public/runners",
  platform: "browser",
  define: {
    "process.env.NODE_ENV": '"production"',
    global: "globalThis",
    __VUE_OPTIONS_API__: "true",
    __VUE_PROD_DEVTOOLS__: "false",
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "false",
  },
  inject: ["runtime/globals.js"],
  alias: {
    "node:stream": "stream-browserify",
    "node:events": "events",
    "node:buffer": "buffer",
    "node:path": "path-browserify",
    "node:url": "./runtime/url.js",
    stream: "stream-browserify",
    path: "path-browserify",
  },
});
