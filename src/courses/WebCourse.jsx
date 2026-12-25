"use client";
import WebEditor from "./WebEditor";
import Link from "next/link";
import { useState } from "react";
import LessonLayout from "../LessonLayout";
import Catalog from "../Catalog";
import { useStudy } from "../StudyShell";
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
  const { name, units } = courses[slug],
    base = "/courses/" + slug;
  const done = state.web?.[slug] ?? [];
  const unit = units[index];
  if (!unit)
    return (
      <Catalog slug={slug}>
        {slug !== "javascript" && (
          <Link className="back" href="/courses/javascript">
            JavaScript အခြေခံမှ စတင်ရန် →
          </Link>
        )}
        <Setup slug={slug} />
      </Catalog>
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
    <LessonLayout
      course={name}
      base={base}
      index={index}
      total={units.length}
      title={unit.title}
      done={done.includes(index)}
      body={unit.body}
      example={unit.code}
      challenge={
        unit.tests ? (
          <p lang="my">{unit.task}</p>
        ) : (
          <>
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
          </>
        )
      }
      resources={
        <>
          {unit.tests && (
            <details>
              <summary>Test cases</summary>
              <pre>
                {unit.tests
                  .map((t) => (typeof t === "string" ? t : t.join(" ")))
                  .join("\n")}
              </pre>
            </details>
          )}
          {unit.solution && (
            <details>
              <summary>Show solution</summary>
              <pre id="solution">{unit.solution}</pre>
            </details>
          )}
          <Setup slug={slug} />
        </>
      }
    >
      <WebEditor slug={slug} unit={unit} index={index} onPass={complete} />
    </LessonLayout>
  );
}
