"use client";
import WebEditor from "./WebEditor";
import Link from "next/link";
import { useState } from "react";
import { useStudy, number } from "../StudyShell";
import courses from "./data.json";

function Setup({ slug }) {
  const framework = slug === "react" || slug === "vue";
  return (
    <details className="setup">
      <summary>Setup · ကိုယ်တိုင် စမ်းသပ်ရန်</summary>
      <p>
        Node.js နဲ့ npm ကို စက်ထဲမှာ အရင်ထည့်ပါ။ Terminal မှာ အောက်ပါ command တွေကို တစ်ကြောင်းစီ
        သုံးပါ။
      </p>
      {framework ? (
        <>
          <pre>
            {[
              "npm create vite@latest trail-" + slug + " -- --template " + slug,
              "cd trail-" + slug,
              "npm install",
              "npm run dev",
            ].join("\n")}
          </pre>
          <p>
            Terminal မှာ ပြတဲ့ လိပ်စာကို ဖွင့်ပါ။ နမူနာတစ်ခုစီကို{" "}
            <code>{slug === "react" ? "src/App.jsx" : "src/App.vue"}</code> ထဲ
            အစားထိုးပြီး သိမ်းပါ။ ဖိုင်အမည်နှစ်ခု ပါရင် သက်ဆိုင်ရာဖိုင်အလိုက် ခွဲရေးပါ။
          </p>
        </>
      ) : (
        <>
          <p>
            ဖိုင်တွဲအသစ်ထဲမှာ နမူနာကို <code>app.mjs</code> အဖြစ် သိမ်းပါ။ ဖိုင်နှစ်ခု ပါရင် အမည်အလိုက်
            ခွဲသိမ်းပါ။ အဲဒီဖိုင်တွဲထဲကနေ run ပါ။
          </p>
          <pre>node app.mjs</pre>
        </>
      )}
    </details>
  );
}
export default function WebCourse({ slug, index }) {
  const { state, update } = useStudy();
  const [choice, setChoice] = useState(null);
  const { name, summary, units } = courses[slug],
    base = "/courses/" + slug;
  const done = state.web?.[slug] ?? [];
  const unit = units[index];
  if (!unit)
    return (
      <>
        <div className="flex">
          <h1>{name}</h1>
          <strong>
            {done.length} / {units.length} completed
          </strong>
        </div>
        <p lang="my">{summary}</p>
        {slug !== "javascript" && (
          <Link className="back" href="/courses/javascript">
            JavaScript အခြေခံမှ စတင်ရန် →
          </Link>
        )}
        <Link className="btn primary labLink" href={"/playground/" + slug}>
          Open {name} Playground →
        </Link>
        <Setup slug={slug} />
        <section id="list">
          {units.map((u, i) => (
            <Link className="row" key={u.title} href={base + "/" + (i + 1)}>
              <span className="tile" style={{ background: "var(--soft)" }}>
                {number(i)}
              </span>
              <div className="info">
                <div className="name">{u.title}</div>
                {u.tests && (
                  <small className="done">
                    Coding lab ·{" "}
                    {
                      u.tests.filter(
                        (t) => typeof t === "string" || t[0] === "text",
                      ).length
                    }{" "}
                    checks
                  </small>
                )}
                <div className="desc" lang="my">
                  {u.body.split("။")[0]}။
                </div>
              </div>
              <span className="btn">
                {done.includes(i) ? "✓ Review" : "Start lesson"}
              </span>
            </Link>
          ))}
        </section>
      </>
    );
  function choose(i) {
    setChoice(i);
    if (i === unit.answer) complete();
  }
  function complete() {
    update((s) => ({
      ...s,
      web: {
        ...s.web,
        [slug]: [...new Set([...(s.web?.[slug] ?? []), index])],
      },
    }));
  }
  const correct = choice === unit.answer;
  return (
    <>
      <Link className="back" href={base}>
        ← {name} · All lessons
      </Link>
      <div className="small">
        Lesson {number(index)} of {units.length}
        {done.includes(index) ? " · Completed" : ""}
      </div>
      <h1>{unit.title}</h1>
      {unit.tests ? (
        <article className="box labTask">
          <p lang="my">{unit.body}</p>
          <h2>Challenge</h2>
          <p lang="my">{unit.task}</p>
          <details>
            <summary>Test cases</summary>
            <pre>
              {unit.tests
                .map((t) => (typeof t === "string" ? t : t.join(" ")))
                .join("\n")}
            </pre>
          </details>
        </article>
      ) : (
        <div className="study">
          <article className="box">
            <h2>1. Learn</h2>
            <p lang="my">{unit.body}</p>
            <pre lang="en">{unit.code}</pre>
            <Setup slug={slug} />
          </article>
          <section className="box">
            <h2>2. Check your understanding</h2>
            <p lang="my">{unit.question}</p>
            {unit.options.map((o, i) => (
              <button
                key={o}
                className="answer"
                aria-pressed={i === choice}
                onClick={() => choose(i)}
              >
                <code>{o}</code>
              </button>
            ))}
            <p role="status" lang="my" className={correct ? "done" : "error"}>
              {choice !== null &&
                (correct
                  ? "✓ မှန်ပါတယ်။ " + unit.why
                  : "အဖြေ မမှန်သေးပါ။ နမူနာကို ပြန်ဖတ်ပြီး ထပ်ရွေးပါ။")}
            </p>
          </section>
        </div>
      )}
      <WebEditor slug={slug} unit={unit} index={index} onPass={complete} />
      <div id="next">
        {done.includes(index) && (
          <Link
            className="btn primary"
            href={index + 1 === units.length ? base : base + "/" + (index + 2)}
          >
            {index + 1 === units.length
              ? "View course progress"
              : "Next lesson"}{" "}
            →
          </Link>
        )}
      </div>
    </>
  );
}
