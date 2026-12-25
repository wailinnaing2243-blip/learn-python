"use client";
import Link from "next/link";
import { useState } from "react";
import { Artwork, Icon, number, useStudy } from "./StudyShell";
import my from "./python-my.json";
import { lessons } from "./lessons";

const tracks = [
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
const group = (i) => (i < 12 ? 1 : i < 18 ? 2 : i < 24 ? 3 : i < 28 ? 4 : 5);
export default function Catalog() {
  const { state, topic, setTopic } = useStudy(),
    [filter, setFilter] = useState(0);
  const n = state.done.length,
    percent = Math.round((n / lessons.length) * 100);
  const next = lessons.findIndex(
    (_, i) => (!topic || topic === group(i)) && !state.done.includes(i),
  );
  const items = lessons
    .map(([title, , time, emoji], i) => {
      const done = state.done.includes(i);
      if (
        (topic && topic !== group(i)) ||
        (filter === 1 && done) ||
        (filter === 2 && !done)
      )
        return null;
      return (
        <Link key={i} className="row" href={"/lessons/" + (i + 1)}>
          <div className="tile" style={{ background: colors[i % 6] }}>
            {emoji}
          </div>
          <div className="info">
            <div className={"small " + (done ? "done" : "")}>
              Lesson {number(i)} · {tracks[group(i)]}
              {done && " · Completed"}
            </div>
            <div className="name">{title}</div>
            <div className="desc" lang="my">
              {my[i][0]}
            </div>
          </div>
          <div className="meta">
            <Icon name="clock" />
            {time} min
          </div>
          <span className={"btn " + (i === next ? "primary" : "")}>
            {done ? (
              <>
                <Icon name="check" />
                Review
              </>
            ) : state.draft[i] != null ? (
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
          <Icon name="leaf" /> Beginner to practical Python
        </div>
        <h1>Learn Python</h1>
        <p>အခြေခံကနေ လက်တွေ့ Project အထိ</p>
        <div className="progress">
          <div className="flex">
            <span>
              {n} of {lessons.length} lessons completed
            </span>
            <span>{percent}%</span>
          </div>
          <div className="track">
            <div style={{ width: percent + "%" }} />
          </div>
        </div>
      </section>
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
