"use client";

import { useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { VALUE_LESSONS } from "@/data/content";
import { STAGES, type StageKey } from "@/data/sections";

export default function ValueLessonsPage() {
  const [stage, setStage] = useState<StageKey | "All">("All");
  const list = VALUE_LESSONS.filter((l) => stage === "All" || l.stage === stage);
  return (
    <PageShell title="Value Lessons" sample tagline="Every lesson begins with a story and ends with something to try.">
      <div className="flex gap-2">
        <Link href="/learning" className="btn btn-secondary">Videos</Link>
        <Link href="/learning/value-lessons" className="btn btn-primary">Value Lessons</Link>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="min-h-11 px-3 rounded-full border" onClick={() => setStage("All")}>All stages</button>
        {STAGES.map((s) => <button key={s.stage} type="button" className="min-h-11 px-3 rounded-full border" onClick={() => setStage(s.stage)}>{s.stage}</button>)}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {list.map((lesson) => (
          <Link key={lesson.slug} href={`/learning/value-lessons/${lesson.slug}`} className="card p-5">
            <p className="text-sm text-[var(--gold-text)]">{lesson.stage} · {lesson.value}</p>
            <h2 className="text-2xl">{lesson.title}</h2>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
