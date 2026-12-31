"use client";

import { use, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { ACTIVITIES } from "@/data/content";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function ActivityDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const item = ACTIVITIES.find((a) => a.id === id);
  const store = useNirmaan();
  const [done, setDone] = useState(false);
  if (!item) return <PageShell title="Activities"><p>Activity not found.</p></PageShell>;
  return (
    <PageShell title={item.title} sample tagline={`${item.group} · ${item.level} · ${item.duration}`}>
      <ol className="space-y-3">
        {item.steps.map((step, i) => (
          <li key={step} className="card p-4 flex gap-3">
            <span className="w-10 h-10 rounded-full bg-[var(--maroon)] text-[var(--ivory)] flex items-center justify-center">{i + 1}</span>
            <div>
              <div className="h-16 rounded-xl bg-[var(--sandalwood)] mb-2" aria-hidden="true" />
              <p>{step}</p>
            </div>
          </li>
        ))}
      </ol>
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => {
          if (!store.activeChild) return;
          store.addTask({ childId: store.activeChild.id, title: `Activity: ${item.title}`, timeSlot: "Daytime", time: "16:00", category: "Creativity", stars: 10 });
          store.awardBadge(store.activeChild.id, "Activity Badge");
          setDone(true);
        }}
      >
        {done ? "Marked done in planner" : "Mark Done in Planner"}
      </button>
    </PageShell>
  );
}
