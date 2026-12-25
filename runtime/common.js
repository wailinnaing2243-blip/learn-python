import { transform } from "sucrase";
const send = (data) =>
  typeof document === "undefined"
    ? postMessage(data)
    : parent.postMessage(data, "*");
function format(value) {
  if (typeof value === "string") return value;
  if (value instanceof Error) return value.message;
  try {
    return JSON.stringify(value) ?? String(value);
  } catch {
    return String(value);
  }
}
let lines = 0;
for (const method of [
  "log",
  "info",
  "warn",
  "error",
  "debug",
  "table",
  "dir",
]) {
  console[method] = (...values) => {
    if (lines++ < 200)
      send({ log: values.map(format).join(" ").slice(0, 5000) });
  };
}
export function fail(error) {
  send({ error: String(error?.message ?? error) });
}
addEventListener("unhandledrejection", (event) => fail(event.reason));
addEventListener("error", (event) => fail(event.message));
export function compile(code, jsx = false) {
  return transform(code, {
    transforms: jsx ? ["jsx", "imports"] : ["imports"],
    jsxRuntime: "automatic",
    production: true,
  }).code;
}
export function resolve(modules) {
  return (name) => {
    const id = name.replace(/^node:/, "");
    if (!Object.hasOwn(modules, id))
      throw Error("Module unavailable in this playground: " + name);
    return modules[id];
  };
}
export function start(run) {
  addEventListener("message", async function receive(event) {
    if (typeof document !== "undefined" && event.source !== parent) return;
    removeEventListener("message", receive);
    try {
      const result = await run(event.data);
      send({ ready: true, passed: result });
    } catch (e) {
      fail(e);
    }
  });
}
export async function runScript({ code, tests = [], args = "" }, modules = {}) {
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  const files = code.split(/^\/\/ app\.mjs\s*$/m);
  if (files.length === 2 && files[0].includes("// math.mjs")) {
    const math = {};
    await new AsyncFunction("exports", compile(files[0]))(math);
    modules["./math.mjs"] = math;
    code = files[1];
  }
  const testCode = tests
    .map(
      (t) => "await check(" + JSON.stringify(t) + ", async () => (" + t + "))",
    )
    .join(";\n");
  const fn = new AsyncFunction(
    "require",
    "exports",
    "module",
    "process",
    "Buffer",
    "check",
    compile(code) + "\n;" + testCode,
  );
  const exports = {};
  await fn(
    resolve(modules),
    exports,
    { exports },
    modules.process,
    modules.buffer?.Buffer,
    async (label, test) => {
      if (!(await test())) throw Error("Check failed · " + label);
    },
  );
  return tests.length;
}
export async function previewChecks(steps = []) {
  const root = document.getElementById("root");
  const wait = () => new Promise((r) => setTimeout(r, 80));
  await wait();
  for (const [action, selector, value] of steps) {
    const el = root.querySelector(selector);
    if (!el) throw Error("Missing element: " + selector);
    if (action === "click") el.click();
    if (action === "input") {
      Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      ).set.call(el, value);
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (action === "text" && el.textContent.trim() !== value)
      throw Error(selector + " expected " + value + ", got " + el.textContent);
    await wait();
  }
  return steps.length;
}
