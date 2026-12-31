"use client";

import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { SampleBadge } from "@/components/SampleBadge";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function NotesPage() {
  const store = useNirmaan();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  return (
    <PageShell title="Notes" eyebrow="Section 11" tagline="A shared notes space for the family.">
      <form
        className="card p-5 space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim() || !content.trim()) return;
          store.addNote({ title: title.trim(), author: store.parent?.name.split(" ")[0] || "Family", category: "Family", content: content.trim() });
          setTitle("");
          setContent("");
        }}
      >
        <input className="w-full min-h-11 px-3 rounded-xl border" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="w-full min-h-24 p-3 rounded-xl border" placeholder="Note" value={content} onChange={(e) => setContent(e.target.value)} />
        <button className="btn btn-primary" type="submit">Add note</button>
      </form>
      <div className="grid md:grid-cols-2 gap-4">
        {store.notes.map((note) => (
          <article key={note.id} className="card p-4">
            {note.sample && <SampleBadge />}
            <h2 className="text-xl mt-1">{note.title}</h2>
            <p className="text-sm text-[var(--brown)]">{note.author}</p>
            <p className="mt-2">{note.content}</p>
            <button type="button" className="underline mt-2" onClick={() => store.deleteNote(note.id)}>Delete</button>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
