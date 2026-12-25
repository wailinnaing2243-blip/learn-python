import Link from "next/link";
import { Icon, number } from "./StudyShell";

export default function LessonLayout({
  course,
  base,
  index,
  total,
  title,
  time,
  done,
  body,
  example,
  challenge,
  resources,
  children,
}) {
  const last = index === total - 1;
  const route = base === "/" ? "/lessons" : base;
  return (
    <>
      <div className="lessonBar">
        <Link className="back" href={base}>
          <Icon name="book" />
          All {course} lessons
        </Link>
        <div className="position">
          Lesson {number(index)} of {total}
          {time && <span> · {time} min</span>}
          {done && <span className="done"> ✓ Completed</span>}
        </div>
      </div>
      <h1 className="lessonTitle">{title}</h1>
      <div className="study lessonGrid">
        <article className="box reading">
          <h2>
            <Icon name="book" />
            Learn
          </h2>
          <p lang="my">{body}</p>
          {example && <pre id="example">{example}</pre>}
          <h2 className="challenge">
            <Icon name="code" />
            Practice
          </h2>
          {challenge}
          {resources}
        </article>
        <div className="workbench">
          {children}
          <div className="lessonNav">
            {index > 0 && (
              <Link className="back" href={route + "/" + index}>
                ← Previous
              </Link>
            )}
            <div id="next">
              {done && (
                <Link
                  className="btn primary"
                  href={last ? base : route + "/" + (index + 2)}
                >
                  {last ? "View course progress" : "Next lesson →"}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function CodePanel({
  course,
  file,
  code,
  onChange,
  onKeyDown,
  onRun,
  onReset,
  onStop,
  busy,
  locked = false,
  output,
  feedback,
  status,
  preview,
  options,
  free,
}) {
  const editor = (
    <article className="box coding">
      <div className="flex">
        <h2>
          <Icon name="code" />
          {file}
        </h2>
        <button id="reset" disabled={locked} onClick={onReset}>
          Reset code
        </button>
      </div>
      <textarea
        aria-label={course + " code"}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        value={code}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        disabled={locked}
        rows={free ? 17 : 12}
      />
      {options}
      <div className="runBar">
        <button className="primary" id="run" onClick={onRun} disabled={busy}>
          <span aria-hidden="true">▶</span>Run code
        </button>
        <button onClick={onStop} disabled={!onStop}>
          Stop
        </button>
        <small>Ctrl + Enter</small>
      </div>
    </article>
  );
  const results = (
    <section className="box results">
      <h2>{preview ? "Live preview" : "Output"}</h2>
      {preview}
      {preview && <strong>Output</strong>}
      <pre
        id="out"
        aria-live="polite"
        className={status === "error" ? "error" : ""}
      >
        {output}
      </pre>
      <div id="feedback" className={status} role="status">
        {feedback}
      </div>
    </section>
  );
  return free ? (
    <>
      <h1 className="lessonTitle">{course} Playground</h1>
      <div className="study playground">
        {editor}
        {results}
      </div>
    </>
  ) : (
    <>
      {editor}
      {results}
    </>
  );
}
