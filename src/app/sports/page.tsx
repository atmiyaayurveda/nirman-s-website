"use client";

import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function SportsPage() {
  const { parentSignedIn } = useNirmaan();
  const [saved, setSaved] = useState(false);
  return (
    <PageShell title="Sports" eyebrow="Section 13 · Exclusive" sample tagline="Updates, learning and training.">
      <p className="inline-flex px-3 py-1 rounded-full bg-[var(--maroon)] text-[var(--gold-light)] text-sm">Exclusive</p>
      <section className="card p-5">
        <h2 className="text-2xl">Sports updates</h2>
        <p>Sample: school sports morning on Friday. Wear comfortable shoes and bring water.</p>
      </section>
      <div className="grid md:grid-cols-2 gap-4">
        {["Athletics basics", "Racquet footwork", "Team fielding", "Yoga and flexibility"].map((track) => (
          <div key={track} className="card p-4"><h2 className="text-xl">{track}</h2><p className="text-sm">Learning and training sample.</p></div>
        ))}
      </div>
      <p>Sports teachers are vetted and connect only through parents. Connections stay disabled until vetting and legal review.</p>
      <form className="card p-5 max-w-lg space-y-3" onSubmit={(e) => { e.preventDefault(); setSaved(true); }}>
        <textarea className="w-full min-h-24 p-3 rounded-xl border" required disabled={!parentSignedIn} />
        <button className="btn btn-primary" disabled={!parentSignedIn} type="submit">Send inquiry</button>
        {saved && <p>Inquiry saved for the parent. No teacher has been contacted.</p>}
      </form>
    </PageShell>
  );
}
