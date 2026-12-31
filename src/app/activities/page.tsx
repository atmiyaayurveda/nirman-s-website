"use client";

import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { ACTIVITIES } from "@/data/content";

const GROUPS = ["Building & Making", "Logic & Problem Solving", "Memory & Focus", "Creativity", "Health & Movement", "Values & Manners"];

export default function ActivitiesPage() {
  return (
    <PageShell title="Activities" eyebrow="Section 7" sample tagline="Hands-on activities in six groups.">
      <div className="flex gap-2">
        <Link href="/activities" className="btn btn-primary">Activities</Link>
        <Link href="/activities/make-and-do" className="btn btn-secondary">Make & Do</Link>
      </div>
      {GROUPS.map((group) => (
        <section key={group} className="space-y-3">
          <h2 className="text-2xl">{group}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {ACTIVITIES.filter((a) => a.group === group).map((item) => (
              <Link key={item.id} href={`/activities/${item.id}`} className="card p-5">
                <p className="text-sm text-[var(--gold-text)]">{item.level} · {item.duration}</p>
                <h3 className="text-xl">{item.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </PageShell>
  );
}
