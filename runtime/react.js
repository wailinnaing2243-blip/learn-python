import { guardLoops } from "./guard";
import React from "react";
import * as jsx from "react/jsx-runtime";
import * as dom from "react-dom/client";
import { compile, start, resolve, previewChecks, fail } from "./common";
start(async ({ code, tests }) => {
  const exports = {};
  const App = new Function(
    "React",
    "exports",
    "require",
    guardLoops(compile(code, true)) +
      "\nreturn exports.default || (typeof App==='function'?App:null)",
  )(
    React,
    exports,
    resolve({
      react: React,
      "react/jsx-runtime": jsx,
      "react-dom/client": dom,
    }),
  );
  if (App)
    dom
      .createRoot(document.getElementById("root"), { onUncaughtError: fail })
      .render(React.createElement(App));
  return previewChecks(tests);
});
