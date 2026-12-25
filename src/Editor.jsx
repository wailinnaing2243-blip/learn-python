"use client";
import LessonLayout, { CodePanel } from "./LessonLayout";
import { useEffect, useRef, useState } from "react";
import my from "./python-my.json";
import { lessons } from "./lessons";
import { useStudy } from "./StudyShell";

const emptyOutput = "Run your code to see the result.";
export default function Editor({ index }) {
  const { state, update } = useStudy(),
    free = index === -1;
  const [
    title,
    ,
    time,
    ,
    ,
    example,
    ,
    target,
    ,
    solution,
    checks,
    extension,
    setup,
  ] = lessons[index] || [
    "Playground",
    "",
    "",
    "",
    "",
    "print('Hello, Python!')",
  ];
  const code = state.draft[index] ?? example;
  const [output, setOutput] = useState(emptyOutput),
    [feedback, setFeedback] = useState(""),
    [status, setStatus] = useState(""),
    [busy, setBusy] = useState(false);
  const job = useRef(null);
  function stop() {
    if (job.current) {
      job.current.worker.terminate();
      clearTimeout(job.current.timer);
      job.current = null;
    }
  }
  useEffect(() => stop, []);
  function edit(value) {
    update((s) => ({ ...s, draft: { ...s.draft, [index]: value } }));
    setFeedback("");
  }
  function reset() {
    update((s) => {
      const draft = { ...s.draft };
      delete draft[index];
      return { ...s, draft };
    });
    setFeedback("");
    setOutput(emptyOutput);
  }
  function run() {
    if (job.current) return;
    setBusy(true);
    setOutput("Running…");
    setFeedback("");
    setStatus("");
    function finish({ output = "", error, failed }) {
      stop();
      setBusy(false);
      setOutput(output + (error || "") || "(No output)");
      if (failed || error) {
        setStatus("error");
        setFeedback(
          failed ? "Check failed — " + failed : "Code ကို စစ်ပြီး ထပ်စမ်းပါ။",
        );
        return;
      }
      if (free) return;
      if (output.trimEnd() !== target) {
        setFeedback(
          "Expected output နဲ့ ပြန်တိုက်ကြည့်ပါ။ Space နဲ့ စာလုံးအကြီးအသေးကိုပါ စစ်ပါ။",
        );
        return;
      }
      update((s) => ({ ...s, done: [...new Set([...s.done, index])] }));
      setStatus("done");
      setFeedback(
        new Set([...state.done, index]).size === lessons.length
          ? "သင်တန်း ပြီးပါပြီ။"
          : checks
            ? "စစ်ဆေးချက် " + checks.length + " ခုလုံး အောင်ပါတယ်။ သင်ခန်းစာ ပြီးပါပြီ။"
            : "အဖြေမှန်ပါတယ်။ သင်ခန်းစာ ပြီးပါပြီ။",
      );
    }
    try {
      const worker = new Worker("/python-worker.js");
      job.current = {
        worker,
        timer: setTimeout(
          () =>
            finish({ error: "Time limit reached. Check for an endless loop." }),
          5000,
        ),
      };
      worker.onmessage = (e) => finish(e.data);
      worker.onerror = () =>
        finish({ error: "Could not start Python. Reload and try again." });
      worker.postMessage({ code, checks, setup });
    } catch {
      finish({ error: "Could not start Python. Reload and try again." });
    }
  }
  function keyDown(e) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      run();
    } else if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      const area = e.currentTarget;
      area.setRangeText("    ", area.selectionStart, area.selectionEnd, "end");
      edit(area.value);
    }
  }

  const panel = (
    <CodePanel
      course="Python"
      file="main.py"
      free={free}
      code={code}
      onChange={edit}
      onKeyDown={keyDown}
      onRun={run}
      onReset={reset}
      busy={busy}
      locked={busy}
      onStop={
        busy
          ? () => {
              stop();
              setBusy(false);
              setOutput("Stopped");
            }
          : undefined
      }
      output={output}
      feedback={feedback}
      status={status}
    />
  );
  if (free) return panel;
  return (
    <LessonLayout
      course="Python"
      base="/"
      index={index}
      total={lessons.length}
      title={title}
      time={time}
      done={state.done.includes(index)}
      body={my[index][1]}
      example={example}
      challenge={
        <>
          <p lang="my">နမူနာကို Run code နှိပ်ပြီး စမ်းကြည့်ပါ။ {my[index][2]}</p>
          {checks && (
            <p className="note">
              နမူနာ print ကို ထားပေးပါ။ ထပ်ဆောင်းစစ်ဆေးချက် {checks.length} ခုလုံး
              အောင်ရပါမယ်။
            </p>
          )}
          <strong>Expected output</strong>
          <pre id="target">{target}</pre>
        </>
      }
      resources={
        <>
          <details>
            <summary>Hint</summary>
            <p lang="my">{my[index][3]}</p>
          </details>
          <details>
            <summary>Show solution</summary>
            <pre id="solution">{solution}</pre>
          </details>
          {extension && (
            <details>
              <summary>Try on your computer</summary>
              <p>ဒီလေ့ကျင့်ခန်းကို ကိုယ့်စက်မှာ Python 3 နဲ့ စမ်းကြည့်ပါ။</p>
              <pre id="desktop">{extension}</pre>
            </details>
          )}
        </>
      }
    >
      {panel}
    </LessonLayout>
  );
}
