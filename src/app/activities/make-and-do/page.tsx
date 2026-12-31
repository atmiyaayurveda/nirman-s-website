"use client";

import { useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { MAKE_AND_DO } from "@/data/content";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function MakeAndDoPage() {
  const store = useNirmaan();
  const [open, setOpen] = useState(MAKE_AND_DO[0].slug);
  const project = MAKE_AND_DO.find((p) => p.slug === open) || MAKE_AND_DO[0];
  return (
    <PageShell title="Make & Do" sample tagline="Make something with your hands, and learn something with your heart.">
      <div className="flex gap-2">
        <Link href="/activities" className="btn btn-secondary">Activities</Link>
        <Link href="/activities/make-and-do" className="btn btn-primary">Make & Do</Link>
      </div>
      <div className="flex flex-wrap gap-2">
        {MAKE_AND_DO.map((p) => (
          <button key={p.slug} type="button" className="min-h-11 px-3 rounded-full border" onClick={() => setOpen(p.slug)}>{p.stage}</button>
        ))}
      </div>
      <article className="card p-6 space-y-3">
        <p className="text-sm text-[var(--gold-text)]">{project.stage} · {project.time} · {project.value}</p>
        <h2 className="text-3xl">{project.title}</h2>
        <p><strong>Materials:</strong> {project.materials.join(", ")}</p>
        <p><strong>Safety:</strong> {project.safety}</p>
        <ol className="list-decimal pl-5">{project.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            if (!store.activeChild) return;
            store.addTask({ childId: store.activeChild.id, title: `Make & Do: ${project.title}`, timeSlot: "Daytime", time: "16:30", category: "Creativity", stars: 10 });
            store.awardBadge(store.activeChild.id, "Maker");
          }}
        >
          Mark Done in Planner
        </button>
      </article>
    </PageShell>
  );
}
