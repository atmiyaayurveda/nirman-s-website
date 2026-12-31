"use client";

import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function CollabPage() {
  const { parentSignedIn } = useNirmaan();
  const [sent, setSent] = useState(false);
  return (
    <PageShell title="Collab" eyebrow="Section 12" sample tagline="Parents and experts working together.">
      <p>Experts are vetted. They connect only through parents. Connections stay disabled until vetting and legal review.</p>
      <div className="grid md:grid-cols-3 gap-4">
        {["Child health habits", "Study habits", "Manners at home"].map((area) => (
          <div key={area} className="card p-4"><h2 className="text-xl">{area}</h2><p className="text-sm">Sample topic. No expert is connected yet.</p></div>
        ))}
      </div>
      <form className="card p-5 max-w-lg space-y-3" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
        <h2 className="text-2xl">Request</h2>
        {!parentSignedIn && <p>Log in as a parent to send a request.</p>}
        <textarea className="w-full min-h-24 p-3 rounded-xl border" required disabled={!parentSignedIn} />
        <button className="btn btn-primary" type="submit" disabled={!parentSignedIn}>Send request</button>
        {sent && <p>Request saved on this device. No expert has been contacted.</p>}
      </form>
    </PageShell>
  );
}
