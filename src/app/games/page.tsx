"use client";

import { useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { GamesTabs } from "@/components/GamesTabs";
import { GAMES } from "@/data/content";
import { STAGES, VALUES, type StageKey, type ValueKey } from "@/data/sections";

export default function GamesPage() {
  const [stage, setStage] = useState<StageKey | "All">("All");
  const [value, setValue] = useState<ValueKey | "All">("All");
  const list = GAMES.filter((g) => (stage === "All" || g.stage === stage) && (value === "All" || g.value === value));
  return (
    <PageShell title="Games & Quiz" eyebrow="Section 6" sample tagline="Play, think and grow, one small win at a time.">
      <GamesTabs />
      <p className="text-sm text-[var(--brown)]">Games & Quiz details remain Open. These samples are placeholders for final content.</p>
      <div className="flex flex-wrap gap-2">
        {(["All", ...STAGES.map((s) => s.stage)] as const).map((s) => (
          <button key={s} type="button" className="min-h-11 px-3 rounded-full border" onClick={() => setStage(s)}>{s}</button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {(["All", ...VALUES] as const).map((v) => (
          <button key={v} type="button" className="min-h-11 px-3 rounded-full border" onClick={() => setValue(v)}>{v}</button>
        ))}
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {list.map((game) => (
          <Link key={game.slug} href={`/games/${game.slug}`} className="card p-5">
            <p className="text-sm text-[var(--gold-text)]">{game.stage} · {game.value}</p>
            <h2 className="text-2xl">{game.title}</h2>
            <p className="text-sm mt-2">{game.summary}</p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
