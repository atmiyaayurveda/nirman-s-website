"use client";

import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { GamesTabs } from "@/components/GamesTabs";
import { BUILTIN_PICTURES } from "@/data/content";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function MakeYourOwnPage() {
  const store = useNirmaan();
  const [format, setFormat] = useState<"Quiz" | "Match Cards" | "Story Path">("Quiz");
  const [title, setTitle] = useState("");
  const [asChild, setAsChild] = useState(false);

  return (
    <PageShell title="Make Your Own" sample tagline="Your family's questions become your family's game.">
      <GamesTabs />
      {!store.parentSignedIn && <p>Log in to save family games. Items stay private to the family. There are no public links.</p>}
      <div className="flex gap-2">
        {(["Quiz", "Match Cards", "Story Path"] as const).map((f) => (
          <button key={f} type="button" className={`btn ${format === f ? "btn-primary" : "btn-secondary"}`} onClick={() => setFormat(f)}>{f}</button>
        ))}
      </div>
      <form
        className="card p-5 space-y-3 max-w-lg"
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim() || !store.parentSignedIn) return;
          store.addCreation({ format, title: title.trim(), createdBy: asChild ? "child" : "parent", payload: `${format} using ${BUILTIN_PICTURES[0]}` });
          setTitle("");
        }}
      >
        <label className="block">Title
          <input className="mt-1 w-full min-h-11 px-3 rounded-xl border" value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <p className="text-sm">Pictures: {BUILTIN_PICTURES.join(", ")} (original built-in set)</p>
        <label className="flex gap-2 items-center min-h-11"><input type="checkbox" checked={asChild} onChange={(e) => setAsChild(e.target.checked)} /> Created by a child (needs parent approval)</label>
        <button className="btn btn-primary" type="submit">Save</button>
      </form>
      <div className="space-y-3">
        {store.creations.filter((c) => store.parentSignedIn && (c.approved || store.parentSignedIn)).map((item) => (
          <div key={item.id} className="card p-4 flex justify-between gap-3">
            <div>
              <p className="text-sm">{item.format} · {item.createdBy}{item.approved ? "" : " · waiting for approval"}</p>
              <h2 className="text-xl">{item.title}</h2>
            </div>
            {!item.approved && store.parentSignedIn && (
              <button type="button" className="btn btn-primary" onClick={() => store.approveCreation(item.id)}>Approve</button>
            )}
          </div>
        ))}
      </div>
    </PageShell>
  );
}
