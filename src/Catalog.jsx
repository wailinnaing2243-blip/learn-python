"use client";
import Link from "next/link";
import { useState } from "react";
import { Artwork, Icon, number, useStudy } from "./StudyShell";
import courses from "./courses/data.json";
import my from "./python-my.json";
import { lessons } from "./lessons";

const pythonTracks = [
  "All topics",
  "Foundations",
  "Everyday data",
  "Automation",
  "Testing & projects",
  "Algorithms & projects",
];
const colors = [
  "#fff2d4",
  "#ede8ff",
  "#dff1ff",
  "#ffe6ea",
  "#e0f7ed",
  "#fff0dc",
];
const pythonGroup = (i) =>
  i < 12 ? 1 : i < 18 ? 2 : i < 24 ? 3 : i < 28 ? 4 : 5;

export default function Catalog({ slug, children }) {
  const { state, topic: pythonTopic, setTopic: setPythonTopic } = useStudy();
  const [webTopic, setWebTopic] = useState(0);
  const [filter, setFilter] = useState(0);
  const course = courses[slug];
  const title = course?.name ?? "Python";
  const units = course?.units ?? lessons;
  const completed = course ? (state.web?.[slug] ?? []) : state.done;
  const tracks = course
    ? ["All topics", "Foundations", "Coding labs"]
    : pythonTracks;
  const [topic, setTopic] = course
    ? [webTopic, setWebTopic]
    : [pythonTopic, setPythonTopic];
  const group = (i) => (course ? (units[i].tests ? 2 : 1) : pythonGroup(i));
  const n = completed.length,
    percent = Math.round((n / units.length) * 100);
  const next = units.findIndex(
    (_, i) => (!topic || topic === group(i)) && !completed.includes(i),
  );
  const items = units
    .map((u, i) => {
      const [name, desc, time, emoji] = course
        ? [u.title, u.body.split("။")[0] + "။", null, null]
        : [u[0], my[i][0], u[2], u[3]];
      const done = completed.includes(i);
      const draft = course ? state.webDraft?.[slug + "-" + i] : state.draft[i];
      const href = (course ? "/courses/" + slug : "/lessons") + "/" + (i + 1);
      if (
        (topic && topic !== group(i)) ||
        (filter === 1 && done) ||
        (filter === 2 && !done)
      )
        return null;
      return (
        <Link key={i} className="row" href={href}>
          <div className="tile" style={{ background: colors[i % 6] }}>
            {emoji ?? <Icon name={u.tests ? "code" : "book"} />}
          </div>
          <div className="info">
            <div className={"small " + (done ? "done" : "")}>
              Lesson {number(i)} · {tracks[group(i)]}
              {done && " · Completed"}
            </div>
            <div className="name">{name}</div>
            <div className="desc" lang="my">
              {desc}
            </div>
          </div>
          <div className="meta">
            {time ? (
              <>
                <Icon name="clock" />
                {time} min
              </>
            ) : u.tests ? (
              u.tests.filter((t) => typeof t === "string" || t[0] === "text")
                .length + " checks"
            ) : (
              "Quiz"
            )}
          </div>
          <span className={"btn " + (i === next ? "primary" : "")}>
            {done ? (
              <>
                <Icon name="check" />
                Review
              </>
            ) : draft != null ? (
              "Resume"
            ) : (
              "Start lesson"
            )}
          </span>
        </Link>
      );
    })
    .filter(Boolean);
  return (
    <>
      <section className="hero">
        <Artwork />
        <div className="tag">
          <Icon name="leaf" /> {title} course
        </div>
        <h1>Learn {title}</h1>
        <p lang="my">{course?.summary ?? "အခြေခံကနေ လက်တွေ့ Project အထိ"}</p>
        <div className="progress">
          <div className="flex">
            <span>
              {n} of {units.length} lessons completed
            </span>
            <span>{percent}%</span>
          </div>
          <div className="track">
            <div style={{ width: percent + "%" }} />
          </div>
        </div>
      </section>
      <div className="courseTools">
        <Link
          className="back"
          href={course ? "/playground/" + slug : "/playground"}
        >
          <Icon name="code" />
          Open {title} Playground →
        </Link>
        {children}
      </div>
      <div className="heading flex">
        <h2>Course lessons</h2>
        <div className="filter">
          <select
            aria-label="Filter lessons"
            value={filter}
            onChange={(e) => setFilter(+e.target.value)}
          >
            {["All lessons", "Incomplete", "Completed"].map((label, i) => (
              <option key={label} value={i}>
                {label}
              </option>
            ))}
          </select>
          <Icon name="down" />
        </div>
      </div>
      <div className="tracks">
        {tracks.map((name, i) => (
          <button
            key={name}
            aria-pressed={i === topic}
            onClick={() => setTopic(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <section id="list">
        {items.length ? (
          items
        ) : (
          <p>
            {filter === 1
              ? "No incomplete lessons in this selection."
              : "Complete a challenge to see it here."}
          </p>
        )}
      </section>
    </>
  );
}
