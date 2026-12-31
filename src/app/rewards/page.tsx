"use client";

import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { DiyaProgress } from "@/components/DiyaProgress";
import { dailyProgress, useNirmaan, weeklyProgress } from "@/lib/nirmaanStore";
import { siteConfig } from "@/config/site";

export default function RewardsPage() {
  const store = useNirmaan();
  const child = store.activeChild;
  const [printTitle, setPrintTitle] = useState<string | null>(null);
  if (!child) {
    return <PageShell title="Rewards & Achievements" eyebrow="Section 9"><p>View a sample family or add a child to see rewards.</p></PageShell>;
  }
  const daily = dailyProgress(store.tasks, child.id);
  const weekly = weeklyProgress(store.weekly, child.id);
  const level = Math.floor(child.stars / 25) + 1;
  const certs = store.certificates.filter((c) => c.childId === child.id);

  return (
    <PageShell title="Rewards & Achievements" eyebrow="Section 9" sample={store.sampleMode} tagline="Encouragement after effort. A missed day never takes rewards away.">
      <div className="grid md:grid-cols-2 gap-4">
        <DiyaProgress done={daily.done} total={daily.total} label="Progress" />
        <DiyaProgress done={weekly.done} total={weekly.total} label="Weekly Progress" emptyLabel="No challenge this week" />
      </div>
      <div className="grid sm:grid-cols-4 gap-3">
        <div className="card p-4"><p className="text-sm">Stars</p><p className="text-3xl font-display">{child.stars}</p></div>
        <div className="card p-4"><p className="text-sm">Level</p><p className="text-3xl font-display">{level}</p></div>
        <div className="card p-4"><p className="text-sm">Streak</p><p className="text-3xl font-display">{child.streakDays} days</p></div>
        <div className="card p-4"><p className="text-sm">Badges</p><p className="text-3xl font-display">{child.badges.length}</p></div>
      </div>
      <section className="card p-5">
        <h2 className="text-2xl">Badges</h2>
        <div className="flex flex-wrap gap-2 mt-3">{child.badges.map((b) => <span key={b} className="px-3 py-2 rounded-full bg-[var(--sandalwood)]">{b}</span>)}</div>
        <p className="text-sm mt-3">Shared group badge rule is Open.</p>
      </section>
      <section className="card p-5 space-y-3">
        <h2 className="text-2xl">Certificates</h2>
        <button type="button" className="btn btn-primary" onClick={() => store.addCertificate(child.id, "Steady effort")}>Create certificate</button>
        {certs.map((c) => (
          <button key={c.id} type="button" className="btn btn-secondary" onClick={() => setPrintTitle(c.title)}>View {c.title}</button>
        ))}
      </section>
      {printTitle && (
        <article className="card p-10 text-center border-4 border-[var(--gold)]">
          <p className="text-[var(--gold-text)]">{siteConfig.siteName}</p>
          <h2 className="text-4xl mt-4">Certificate</h2>
          <p className="mt-4 text-xl">{child.firstName}</p>
          <p>{printTitle}</p>
          <button type="button" className="btn btn-primary mt-6 no-print" onClick={() => window.print()}>Print</button>
        </article>
      )}
    </PageShell>
  );
}
