"use client";

import { useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { FAMILY_TIME } from "@/data/content";
import { STAGES, type StageKey } from "@/data/sections";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function FamilyTimePage() {
  const { activeChild, addTask } = useNirmaan();
  const [stage, setStage] = useState<StageKey>(activeChild?.stage || "Primary");
  const today = FAMILY_TIME.find((a) => a.stage === stage) || FAMILY_TIME[3];
  const [added, setAdded] = useState(false);

  return (
    <PageShell title="Family Time" eyebrow="Section 2" sample tagline="One 10-minute activity a day for parent and child.">
      <div className="flex flex-wrap gap-2">
        {STAGES.map((s) => (
          <button key={s.stage} type="button" className={`min-h-11 px-3 rounded-full border ${stage === s.stage ? "bg-[var(--sandalwood)]" : ""}`} onClick={() => setStage(s.stage)}>{s.stage}</button>
        ))}
      </div>
      <article className="card p-6 space-y-3">
        <p className="text-sm text-[var(--gold-text)]">{today.minutes} minutes · {today.stage}{today.weekly ? " · Gratitude Week" : ""}</p>
        <h2 className="text-3xl">{today.title}</h2>
        <ol className="list-decimal pl-5 space-y-1">{today.steps.map((step) => <li key={step}>{step}</li>)}</ol>
        <p><strong>Talk about it:</strong> {today.question}</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            if (!activeChild) return;
            addTask({ childId: activeChild.id, title: `Family Time: ${today.title}`, timeSlot: "Evening", time: "18:00", category: "Values", stars: 10, source: today.id });
            setAdded(true);
          }}
        >
          Add to planner
        </button>
        {added && <p>Added to the planner.</p>}
        {!activeChild && <p>View a sample family or add a child to save this in the planner.</p>}
      </article>
      <section>
        <h2 className="text-2xl">More activities</h2>
        <div className="grid md:grid-cols-2 gap-3 mt-3">
          {FAMILY_TIME.filter((a) => a.id !== today.id).map((a) => (
            <div key={a.id} className="card p-4"><SampleBadgeInline /> {a.stage}: {a.title}</div>
          ))}
        </div>
      </section>
      <p><Link href="/stories" className="underline">Open Stories</Link> · <Link href="/weekly-challenge" className="underline">Weekly Challenge</Link></p>
    </PageShell>
  );
}

function SampleBadgeInline() {
  return <span className="sample-tag">Sample</span>;
}
