"use client";

import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { HEALTH_PARTS } from "@/data/content";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function HealthyHabitsPage() {
  const store = useNirmaan();
  return (
    <PageShell title="Healthy Habits" eyebrow="Section 15 · Health & Wellness" sample tagline="Food, sleep, yoga, breathing and seasonal routines.">
      <p>Guided by Dr. Sahaj Shah, a doctor at Atmiya Ayurveda.</p>
      <p className="font-semibold">General wellness education. Not a substitute for medical advice.</p>
      <p className="text-sm text-[var(--brown)]">The owner reviews health content before publishing.</p>
      <div className="grid md:grid-cols-2 gap-4">
        {HEALTH_PARTS.map((part) => (
          <article key={part.id} className="card p-5">
            <h2 className="text-2xl">{part.title}</h2>
            <p className="mt-2">{part.text}</p>
            <button
              type="button"
              className="btn btn-primary mt-3"
              onClick={() => {
                if (!store.activeChild) return;
                store.addTask({ childId: store.activeChild.id, title: `Healthy Habits: ${part.title}`, timeSlot: "Morning", time: "07:15", category: "Health", stars: 5 });
              }}
            >
              Add to planner
            </button>
          </article>
        ))}
      </div>
      <p>
        <Link href="/cards" className="underline">Health cards</Link> ·{" "}
        <Link href="/activities" className="underline">Activities</Link> ·{" "}
        <Link href="/sports" className="underline">Sports</Link> ·{" "}
        <Link href="/collab" className="underline">Collab</Link>
      </p>
    </PageShell>
  );
}
