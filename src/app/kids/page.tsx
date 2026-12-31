"use client";

import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { DiyaProgress } from "@/components/DiyaProgress";
import { dailyProgress, useNirmaan } from "@/lib/nirmaanStore";
import { greetingForHour } from "@/lib/progress";

export default function KidsHomePage() {
  const { activeChild, tasks, viewSampleFamily, sampleMode } = useNirmaan();
  const child = activeChild;
  const progress = child ? dailyProgress(tasks, child.id) : { done: 0, total: 0 };
  const hour = new Date().getHours();

  if (!child) {
    return (
      <PageShell title="Kids' Home" tagline="Choose a sample family, or ask a parent to add a child.">
        <button type="button" className="btn btn-primary" onClick={viewSampleFamily}>View sample family</button>
      </PageShell>
    );
  }

  const tiles =
    child.stage === "Playgroup" || child.stage === "Kindergarten" || child.stage === "Pre-primary"
      ? [
          { href: "/stories", label: "Stories" },
          { href: "/family-time", label: "Family Time" },
          { href: "/activities", label: "Play" },
          { href: "/cards", label: "Cards" },
        ]
      : child.stage === "Secondary"
        ? [
            { href: "/dashboard", label: "Planner" },
            { href: "/learning", label: "Learning" },
            { href: "/stories", label: "Stories" },
            { href: "/activities", label: "Activities" },
            { href: "/rewards", label: "Rewards" },
            { href: "/journaling", label: "Journal" },
          ]
        : [
            { href: "/dashboard", label: "Planner" },
            { href: "/stories", label: "Stories" },
            { href: "/cards", label: "Cards" },
            { href: "/games", label: "Play" },
            { href: "/rewards", label: "Rewards" },
          ];

  return (
    <PageShell title="Kids' Home" eyebrow={child.stage} sample={sampleMode} tagline={`${greetingForHour(hour)}, ${child.firstName}.`}>
      <div className="card p-5" style={{ background: "var(--stage-tint)" }}>
        <DiyaProgress done={progress.done} total={progress.total} label="Today's Progress" />
      </div>
      {child.stage === "Kindergarten" && (
        <section className="space-y-3">
          <h2 className="text-3xl">My Day</h2>
          <p>Tap a picture when you finish. A grown-up checks it with you.</p>
          <div className="flex gap-2">
            {["Morning", "Daytime", "Evening"].map((slot) => (
              <span key={slot} className="px-4 py-2 rounded-full bg-[var(--cotton)] border border-[var(--sand)]">{slot}</span>
            ))}
          </div>
        </section>
      )}
      {child.stage === "Secondary" && (
        <section className="card p-5">
          <h2 className="text-2xl">Goal path</h2>
          <p className="text-[var(--brown)]">A quieter home for Classes 6 to 10: subjects, revision and milestones.</p>
        </section>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tiles.map((tile) => (
          <Link key={tile.href} href={tile.href} className="card p-6 text-2xl font-display min-h-[96px] flex items-center" style={{ background: "var(--stage-tint)", color: "var(--stage-ink)" }}>
            {tile.label}
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
