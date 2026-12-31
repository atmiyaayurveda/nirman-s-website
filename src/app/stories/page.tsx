"use client";

import { useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { STORIES } from "@/data/content";
import { STAGES, type StageKey } from "@/data/sections";

export default function StoriesPage() {
  const [stage, setStage] = useState<StageKey | "All">("All");
  const list = STORIES.filter((s) => stage === "All" || s.stage === stage);
  return (
    <PageShell title="Stories" eyebrow="Section 5" sample tagline="Short picture stories, each teaching one value.">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="min-h-11 px-3 rounded-full border" onClick={() => setStage("All")}>All stages</button>
        {STAGES.map((s) => <button key={s.stage} type="button" className="min-h-11 px-3 rounded-full border" onClick={() => setStage(s.stage)}>{s.stage}</button>)}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {list.map((story) => (
          <Link key={story.slug} href={`/stories/${story.slug}`} className="card p-5">
            <p className="text-sm text-[var(--gold-text)]">{story.stage} · {story.value}{story.weekly ? " · Gratitude Week" : ""}</p>
            <h2 className="text-2xl">{story.title}</h2>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
