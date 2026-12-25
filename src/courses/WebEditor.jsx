"use client";
import { useRef, useState, useEffect } from "react";
import { useStudy } from "../StudyShell";
import courses from "./data.json";

const examples = {
  javascript:
    'const prices = [12, 7, 5];\nconst total = prices.reduce((sum, n) => sum + n, 0);\nconsole.log("Total:", total);',
  node: 'import { writeFile, readFile } from "node:fs/promises";\n\nawait writeFile("note.txt", "Hello, Node!");\nconsole.log(await readFile("note.txt", "utf8"));',
  react: courses.react.units[2].code,
  vue: courses.vue.units[1].code,
};
const workerBridge = `
addEventListener("message",({data})=>{
 const worker=new Worker(URL.createObjectURL(new Blob([data.runtime],{type:"text/javascript"})));
 worker.onmessage=e=>parent.postMessage(e.data,"*");
 worker.onerror=e=>parent.postMessage({error:e.message||"Worker failed"},"*");
 worker.postMessage(data.input);
},{once:true});
`;
function sandbox(script) {
  return `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; style-src 'unsafe-inline'; img-src data: blob:; form-action 'none'; base-uri 'none'">
 <style>body{font:16px system-ui;color:#152638;overflow-wrap:anywhere;margin:15px}button,input,select{font:inherit;padding:7px;border:1px solid #9fbbb5;border-radius:7px;margin:3px;max-width:95%}button{background:#e2f7ee;cursor:pointer}</style><div id="root"></div><script>${script.replace(/<\/script/gi, "<\\/script")}</script>`;
}
export default function WebEditor({ slug, unit, index, onPass }) {
  const { state, update } = useStudy();
  const key = slug + "-" + (index ?? "play"),
    initial = unit?.starter ?? unit?.code ?? examples[slug];
  const code = state.webDraft?.[key] ?? initial;
  const preview = slug === "react" || slug === "vue";
  const frame = useRef(null),
    job = useRef(null);
  const [output, setOutput] = useState(""),
    [status, setStatus] = useState(""),
    [args, setArgs] = useState(""),
    [url, setUrl] = useState(
      slug === "node" && index === 7 ? "/products" : "/",
    );
  function dispose() {
    const active = job.current;
    if (!active) return;
    clearTimeout(active.timer);
    window.removeEventListener("message", active.receive);
    active.abort.abort();
    job.current = null;
    frame.current?.replaceChildren();
  }
  useEffect(() => dispose, []);
  function edit(value) {
    update((s) => ({ ...s, webDraft: { ...s.webDraft, [key]: value } }));
    if (status === "running") dispose();
    setStatus("");
  }
  async function run() {
    dispose();
    setStatus("running");
    setOutput("");
    const view = document.createElement("iframe");
    view.title = "Live preview";
    view.sandbox = "allow-scripts";
    const active = { abort: new AbortController() };
    job.current = active;
    function fail(message) {
      dispose();
      setOutput((old) => old + message);
      setStatus("error");
    }
    active.receive = (event) => {
      if (event.source !== view.contentWindow || !event.data) return;
      const { log, error, ready, passed } = event.data;
      if (typeof error === "string" && error) return fail(error);
      if (typeof log === "string")
        setOutput((old) => (old.length < 40000 ? old + log + "\n" : old));
      if (ready) {
        clearTimeout(active.timer);
        setStatus(passed ? "passed" : "ready");
        if (passed && passed === unit?.tests?.length) onPass?.();
      }
    };
    window.addEventListener("message", active.receive);
    try {
      const response = await fetch("/runners/" + slug + ".js", {
        signal: active.abort.signal,
      });
      if (!response.ok) throw Error("Runtime unavailable");
      const runtime = await response.text();
      if (job.current !== active) return;
      const input = { code, args, url, tests: unit?.tests ?? [] };
      view.onload = () => {
        if (job.current === active)
          view.contentWindow.postMessage(
            preview ? input : { runtime, input },
            "*",
          );
      };
      view.srcdoc = sandbox(preview ? runtime : workerBridge);
      frame.current.replaceChildren(view);
      active.timer = setTimeout(() => fail("Time limit reached."), 8000);
    } catch (e) {
      if (job.current === active) fail(e.message);
    }
  }
  function keyDown(e) {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      run();
    }
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      const t = e.currentTarget;
      t.setRangeText("  ", t.selectionStart, t.selectionEnd, "end");
      edit(t.value);
    }
  }
  return (
    <div className="lab">
      {!unit && <h1>{courses[slug].name} Playground</h1>}
      <div className="study">
        <article className="box">
          <div className="flex">
            <strong>
              {
                {
                  react: "App.jsx",
                  vue: "App.vue",
                  node: "app.mjs",
                  javascript: "JavaScript",
                }[slug]
              }
            </strong>
            <button
              id="reset"
              onClick={() => {
                dispose();
                edit(initial);
                setOutput("");
              }}
            >
              Reset code
            </button>
          </div>
          <textarea
            spellCheck={false}
            autoCapitalize="off"
            aria-label={courses[slug].name + " code"}
            value={code}
            onChange={(e) => edit(e.target.value)}
            onKeyDown={keyDown}
            rows={Math.min(24, Math.max(12, initial.split("\n").length + 3))}
          />
          {slug === "node" && (
            <>
              <div className="args">
                <label>
                  CLI arguments
                  <input
                    value={args}
                    onChange={(e) => setArgs(e.target.value)}
                  />
                </label>
                <label>
                  HTTP GET
                  <input value={url} onChange={(e) => setUrl(e.target.value)} />
                </label>
              </div>
              <details>
                <summary>Browser Node API · supported modules</summary>
                <p lang="my">
                  ဖိုင်တွေကို Run တစ်ကြိမ်အတွက်သာ သိမ်းပါတယ်။ HTTP GET ကို browser ထဲမှာပဲ
                  စမ်းသပ်ပါတယ်။ တကယ့် server ဖွင့်ဖို့၊ npm package ထည့်ဖို့ ကိုယ့်စက်မှာ Node.js
                  သုံးပါ။
                </p>
                <code>
                  fs, fs/promises, path, events, buffer, assert, stream,
                  process, url, http (GET)
                </code>
              </details>
            </>
          )}
          <div className="flex">
            <button className="primary" id="run" onClick={run}>
              Run code
            </button>
            <button
              onClick={() => {
                dispose();
                setStatus("stopped");
              }}
            >
              Stop
            </button>
            <small>Ctrl + Enter</small>
          </div>
        </article>
        <section className="box">
          <h2>{preview ? "Live preview" : "Console"}</h2>
          <div ref={frame} hidden={!preview} className="preview" />
          {preview && <strong>Console</strong>}
          <pre id="out" className={status === "error" ? "error" : ""}>
            {output ||
              (status === "running"
                ? "Running…"
                : status
                  ? "(No output)"
                  : "Run your code to see the result.")}
          </pre>
          <div role="status" className="done">
            {status === "passed"
              ? "✓ စစ်ဆေးချက်အားလုံး အောင်ပါတယ်။"
              : status === "stopped"
                ? "Stopped"
                : ""}
          </div>
          {unit?.solution && (
            <details>
              <summary>Show solution</summary>
              <pre id="solution">{unit.solution}</pre>
            </details>
          )}
        </section>
      </div>
    </div>
  );
}
