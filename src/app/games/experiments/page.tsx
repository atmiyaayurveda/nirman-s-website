"use client";

import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { GamesTabs } from "@/components/GamesTabs";
import { EXPERIMENTS } from "@/data/content";

export default function ExperimentsPage() {
  return (
    <PageShell title="Games & Quiz" sample tagline="Everyday what-happens-if explorations.">
      <GamesTabs />
      <div className="grid md:grid-cols-2 gap-4">
        {EXPERIMENTS.map((item) => (
          <Link key={item.slug} href={`/games/${item.slug}`} className="card p-5">
            <p className="text-sm text-[var(--gold-text)]">{item.stage}</p>
            <h2 className="text-2xl">{item.title}</h2>
            <p className="mt-2">{item.prompt}</p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
