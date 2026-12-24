"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { lessons } from "./lessons";
import { Icon, number, useStudy } from "./StudyShell";

const emptyOutput = "Run your code to see the result.";
export default function Editor({ index }) {
  const { state, update } = useStudy(),
    free = index === -1;
  const [
    title,
    ,
    time,
    ,
    body,
    example,
    challenge,
    target,
    hint,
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
          failed
            ? "Check failed — " + failed
            : "Check your code and try again.",
        );
        return;
      }
      if (free) return;
      if (output.trimEnd() !== target) {
        setFeedback(
          "Compare your result with the expected output. Check spacing and capitalization too.",
        );
        return;
      }
      update((s) => ({ ...s, done: [...new Set([...s.done, index])] }));
      setStatus("done");
      setFeedback(
        new Set([...state.done, index]).size === lessons.length
          ? "Course complete!"
          : checks
            ? "All " + checks.length + " checks passed! Lesson complete."
            : "Output matched! Lesson complete.",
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
  return (
    <>
      <Link href="/" className="back">
        <Icon name="book" /> All lessons
      </Link>
      <div className={free ? "wide" : ""}>
        <div className="small">
          {free
            ? "Python editor"
            : "Lesson " +
              number(index) +
              " of " +
              lessons.length +
              " · " +
              time +
              " min"}
        </div>
        <h1>{title}</h1>
        <div className={free ? "wide" : "study"}>
          {!free && (
            <article className="box">
              <h2>1. Learn</h2>
              <p>{body}</p>
              <pre id="example">{example}</pre>
              <h2>2. Try it</h2>
              <p>Run the example, then edit it. {challenge}</p>
              {checks && (
                <p className="note">
                  Keep the sample print call. Your function must also pass{" "}
                  {checks.length} extra checks.
                </p>
              )}
              <strong>Expected output</strong>
              <pre id="target">{target}</pre>
              <details>
                <summary>Hint</summary>
                <p>{hint}</p>
              </details>
              <details>
                <summary>Show solution</summary>
                <pre id="solution">{solution}</pre>
              </details>
              {extension && (
                <details>
                  <summary>Try on your computer</summary>
                  <p>
                    Use a local Python 3 installation for this optional
                    exercise.
                  </p>
                  <pre id="desktop">{extension}</pre>
                </details>
              )}
            </article>
          )}
          <section className="box">
            <div className="flex">
              <h2>{free ? "Your code" : "3. Run your code"}</h2>
              <button id="reset" disabled={busy} onClick={reset}>
                Reset code
              </button>
            </div>
            <textarea
              aria-label="Python code"
              spellCheck={false}
              autoCapitalize="off"
              rows={free ? 13 : checks ? 15 : 9}
              value={code}
              disabled={busy}
              onKeyDown={keyDown}
              onChange={(e) => edit(e.target.value)}
            />
            <div className="flex">
              <button
                id="run"
                className="primary"
                disabled={busy}
                onClick={run}
              >
                Run code
              </button>
              <span className="desc">Ctrl + Enter</span>
            </div>
            <h3 style={{ marginTop: 24 }}>Output</h3>
            <pre id="out" aria-live="polite">
              {output}
            </pre>
            <div id="feedback" className={status} role="status">
              {feedback}
            </div>
            <div id="next">
              {!free &&
                state.done.includes(index) &&
                (index === lessons.length - 1 ? (
                  <Link className="btn" href="/">
                    View course progress
                  </Link>
                ) : (
                  <Link className="btn" href={"/lessons/" + (index + 2)}>
                    Next lesson
                  </Link>
                ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
