import { guardLoops } from "./guard";
import * as vue from "vue/dist/vue.esm-bundler.js";
import {
  parse,
  compileScript,
  compileTemplate,
} from "@vue/compiler-sfc/dist/compiler-sfc.esm-browser.js";
import { compile, start, resolve, previewChecks, fail } from "./common";
function component(source, modules) {
  const { descriptor: d, errors } = parse(source);
  if (errors.length) throw errors[0];
  const exports = {};
  let js =
    d.script || d.scriptSetup
      ? compileScript(d, { id: "example", inlineTemplate: !!d.scriptSetup })
          .content
      : "export default {}";
  new Function("exports", "require", guardLoops(compile(js)))(
    exports,
    resolve(modules),
  );
  if (!d.scriptSetup && d.template) {
    const template = compileTemplate({
      source: d.template.content,
      filename: "App.vue",
      id: "example",
    });
    if (template.errors.length) throw template.errors[0];
    new Function("exports", "require", compile(template.code))(
      exports,
      resolve(modules),
    );
    exports.default.render = exports.render;
  }
  for (const block of d.styles) {
    const el = document.createElement("style");
    el.textContent = block.content;
    document.head.append(el);
  }
  return exports.default;
}
start(async ({ code, tests }) => {
  const modules = { vue };
  const files = code.split("<!-- App.vue -->");
  if (files.length === 2 && files[0].trim())
    modules["./Task.vue"] = component(files[0], modules);
  const app = vue.createApp(component(files.at(-1), modules));
  app.config.errorHandler = fail;
  app.mount("#root");
  return previewChecks(tests);
});
