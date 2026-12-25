"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { paint } from "./paint";
import { paths } from "./paths";
import courses from "./courses/data.json";
import { lessons } from "./lessons";

const StudyContext = createContext(null);
export const useStudy = () => useContext(StudyContext);
export const number = (i) => String(i + 1).padStart(2, "0");
export function Icon({ name }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function Artwork({ logo = false }) {
  const ref = useRef(null);
  useEffect(() => paint(ref.current, logo), [logo]);
  return <canvas ref={ref} width={logo ? 50 : 400} height={logo ? 48 : 100} />;
}
export function StudyShell({ children }) {
  const [state, setState] = useState(null),
    [topic, setTopic] = useState(0);
  const current = useRef(null),
    path = usePathname(),
    router = useRouter();
  useEffect(() => {
    function load() {
      let data;
      try {
        data = JSON.parse(localStorage.getItem("pytrail1"));
      } catch {}
      current.current = {
        ...data,
        done: Array.isArray(data?.done) ? data.done : [],
        draft: data?.draft ?? {},
      };
      setState(current.current);
      document.body.classList.toggle("dark", !!current.current.dark);
    }
    load();
    function sync(e) {
      if (e.key === "pytrail1" || e.key === null) load();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    function migrate() {
      if (location.pathname !== "/") return;
      const hash = location.hash,
        lesson = Number(hash.match(/^#lesson-(\d+)$/)?.[1]);
      if (hash === "#playground") router.replace("/playground");
      else if (lessons[lesson - 1]) router.replace("/lessons/" + lesson);
      else if (hash === "#lessons") router.replace("/");
    }
    migrate();
    window.addEventListener("hashchange", migrate);
    return () => window.removeEventListener("hashchange", migrate);
  }, [path, router]);
  function update(change) {
    const next = change(current.current);
    current.current = next;
    setState(next);
    document.body.classList.toggle("dark", !!next.dark);
    try {
      localStorage.setItem("pytrail1", JSON.stringify(next));
    } catch {}
  }
  const playing = path.startsWith("/playground");
  const active = path.split("/")[2];
  const course = Object.hasOwn(courses, active) ? active : null;
  return (
    <StudyContext.Provider value={{ state, update, topic, setTopic }}>
      <header>
        <div className="wrap">
          <Link className="brand" href="/">
            <Artwork logo />
            PyTrail
          </Link>
          <nav>
            <Link
              id="home"
              className={playing ? "" : "active"}
              href={course ? "/courses/" + course : "/"}
            >
              <Icon name="book" />
              Lessons
            </Link>
            <Link
              className={playing ? "active" : ""}
              id="play"
              href={course ? "/playground/" + course : "/playground"}
            >
              <Icon name="code" />
              Playground
            </Link>
          </nav>
          <button
            id="theme"
            disabled={!state}
            aria-label="Toggle dark mode"
            onClick={() => update((s) => ({ ...s, dark: !s.dark }))}
          >
            <Icon name={state?.dark ? "sun" : "moon"} />
          </button>
        </div>
      </header>
      <main className="wrap">
        <div className="courseTabs" role="navigation" aria-label="Courses">
          <Link
            href={playing ? "/playground" : "/"}
            aria-current={course ? undefined : "page"}
          >
            Python
          </Link>
          {Object.entries(courses).map(([id, c]) => (
            <Link
              key={id}
              href={(playing ? "/playground/" : "/courses/") + id}
              aria-current={path.split("/")[2] === id ? "page" : undefined}
            >
              {c.name}
            </Link>
          ))}
        </div>
        {state && children}
      </main>
    </StudyContext.Provider>
  );
}
