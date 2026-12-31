"use client";

import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { SampleBadge } from "@/components/SampleBadge";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function JournalingPage() {
  const store = useNirmaan();
  const [authorType, setAuthorType] = useState<"child" | "parent">("child");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  return (
    <PageShell title="Journaling" eyebrow="Section 10" tagline="Parents&apos; Journal and Kids&apos; Journal. Private by default.">
      <form
        className="card p-5 space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim() || !body.trim()) return;
          store.addJournalEntry({
            authorType,
            authorName: authorType === "parent" ? store.parent?.name || "Parent" : store.activeChild?.firstName || "Child",
            mood: "Grateful",
            title: title.trim(),
            body: body.trim(),
          });
          setTitle("");
          setBody("");
        }}
      >
        <select className="min-h-11 px-3 rounded-xl border" value={authorType} onChange={(e) => setAuthorType(e.target.value as "child" | "parent")}>
          <option value="child">Kids&apos; Journal</option>
          <option value="parent">Parents&apos; Journal</option>
        </select>
        <input className="w-full min-h-11 px-3 rounded-xl border" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="w-full min-h-24 p-3 rounded-xl border" placeholder="Write here" value={body} onChange={(e) => setBody(e.target.value)} />
        <button className="btn btn-primary" type="submit">Save entry</button>
      </form>
      <div className="grid md:grid-cols-2 gap-4">
        {(["child", "parent"] as const).map((type) => (
          <section key={type} className="space-y-3">
            <h2 className="text-2xl">{type === "child" ? "Kids' Journal" : "Parents' Journal"}</h2>
            {store.journals.filter((j) => j.authorType === type).map((entry) => (
              <article key={entry.id} className="card p-4">
                {entry.sample && <SampleBadge />}
                <h3 className="text-xl mt-1">{entry.title}</h3>
                <p className="text-sm text-[var(--brown)]">{entry.authorName} · {entry.date}</p>
                <p className="mt-2">{entry.body}</p>
              </article>
            ))}
          </section>
        ))}
      </div>
    </PageShell>
  );
}
