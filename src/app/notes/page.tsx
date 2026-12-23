"use client";

import React, { useState } from "react";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function NotesSectionPage() {
  const { notes, addNote, deleteNote, parentName } = useNirmaan();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Study");
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    addNote({
      title: title.trim(),
      author: parentName.split(" ")[0],
      category,
      content: content.trim(),
    });
    setTitle("");
    setContent("");
  };

  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 space-y-2">
        <div className="text-xs font-bold text-[#f5b700]">Nirmaan Section 6 | Family Workspace</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Notes</h1>
        <p className="text-sm sm:text-base text-slate-200">
          Shared space where children and parents record study notes, reading lists, and science project reminders.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#001f3f]">Add New Note</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label htmlFor="note-title" className="block text-xs font-bold text-[#001f3f] mb-1">Note Title</label>
            <input id="note-title" type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Science fair materials needed" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div>
            <label htmlFor="note-cat" className="block text-xs font-bold text-[#001f3f] mb-1">Topic</label>
            <select id="note-cat" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
              <option>Study</option>
              <option>Science</option>
              <option>Routine</option>
              <option>Values</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="note-body" className="block text-xs font-bold text-[#001f3f] mb-1">Note Details</label>
          <textarea id="note-body" rows={3} required value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write note content..." className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
        </div>
        <button type="submit" className="bg-[#001f3f] text-white font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]">
          Save Note
        </button>
      </form>

      {notes.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#e5dec9] p-8 text-center text-sm text-slate-600">
          No notes saved yet. Add a study note above.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {notes.map((n) => (
            <div key={n.id} className="bg-white rounded-2xl border border-[#e5dec9] p-5 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-[#92400e]">
                  <span>{n.category} | {n.author}</span>
                  <span>{n.updatedAt}</span>
                </div>
                <h3 className="font-bold text-lg text-[#001f3f]">{n.title}</h3>
                <p className="text-sm text-slate-700 whitespace-pre-wrap">{n.content}</p>
              </div>
              <button
                type="button"
                onClick={() => deleteNote(n.id)}
                className="self-start text-xs font-bold text-red-700 underline"
              >
                Delete Note
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
