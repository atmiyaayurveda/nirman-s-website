"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useNirmaan } from "@/lib/nirmaanStore";

export function MascotWidget() {
  const { children, activeChildId, voiceNarration, toggleVoiceNarration, speakText, addNote } = useNirmaan();
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [sentNote, setSentNote] = useState<string | null>(null);

  const activeChild = children.find((c) => c.id === activeChildId) || children[0];

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const stageTip = (() => {
    switch (activeChild?.stage) {
      case "Playgroup":
        return "Playgroup tip: pick one picture activity like Little Gardener and praise every effort.";
      case "Kindergarten":
        return "Kindergarten tip: finish Morning Routine tiles, then visit LetterVille Bakery.";
      case "Pre-primary":
        return "Pre-primary tip: try Sum-Thing's Cooking or Pip's Dino Safari for 10 calm minutes.";
      case "Primary":
        return "Primary tip: test Circuit Basics or Structure Lab, then mark it done in your Planner.";
      case "Secondary":
        return "Secondary tip: run a Playbook chapter from Hook to Test, or open Mechanics Sandbox.";
      default:
        return "Take one steady step at a time and collect stars honestly.";
    }
  })();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    addNote({
      title: `Question from ${activeChild?.name.split(" ")[0] || "your child"}`,
      author: activeChild?.name.split(" ")[0] || "Child",
      category: "Study",
      content: question.trim(),
    });
    setSentNote("Saved in Notes on this device. Ask your parent or teacher to open Notes and read it.");
    setQuestion("");
  };

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Nirmaan Mascot Guide and Help"
          className="mb-3 w-80 sm:w-96 bg-white text-[#001f3f] rounded-2xl shadow-2xl border-2 border-[#001f3f] overflow-hidden"
        >
          <div className="bg-[#001f3f] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#f5b700] text-[#001f3f] font-bold flex items-center justify-center text-sm" aria-hidden="true">
                NG
              </span>
              <div>
                <div className="text-sm font-bold">Nirmaan Mascot Guide</div>
                <div className="text-xs text-slate-300">Here to help you learn</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close guide panel"
              className="w-9 h-9 rounded-lg hover:bg-white/15 flex items-center justify-center text-white font-bold"
            >
              X
            </button>
          </div>

          <div className="p-4 space-y-4">
            <div className="bg-[#faf7e8] border border-[#e5dec9] rounded-xl p-3 text-sm text-[#001f3f] space-y-2">
              <p className="font-semibold">
                Hello {activeChild?.name.split(" ")[0] || "Explorer"} ({activeChild?.stage || "Primary"})
              </p>
              <p className="text-xs text-slate-700 leading-relaxed">{stageTip}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => speakText(stageTip)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#001f3f] text-white hover:bg-[#0a2a4d] min-h-[36px]"
                >
                  Read Aloud
                </button>
                <button
                  type="button"
                  onClick={toggleVoiceNarration}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#001f3f] text-[#001f3f] hover:bg-slate-100 min-h-[36px]"
                >
                  Voice: {voiceNarration ? "On" : "Off"}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link href="/dashboard" className="px-3 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-center min-h-[40px] flex items-center justify-center">
                Open Planner
              </Link>
              <Link href="/games" className="px-3 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-center min-h-[40px] flex items-center justify-center">
                Open Games
              </Link>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2 border-t border-slate-200 pt-3">
              <label htmlFor="mascot-question" className="block text-xs font-bold text-[#001f3f]">
                Leave a question for your parent or teacher
              </label>
              <input
                id="mascot-question"
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about a lesson, lab, or schedule..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white text-[#001f3f]"
              />
              <button
                type="submit"
                className="w-full bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold text-xs py-2.5 rounded-lg min-h-[40px]"
              >
                Save Question
              </button>
              {sentNote && <p className="text-xs text-emerald-800 bg-emerald-50 p-2 rounded-lg">{sentNote}</p>}
            </form>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="bg-[#001f3f] hover:bg-[#0a2a4d] text-white border-2 border-[#f5b700] px-4 py-3 rounded-xl shadow-lg font-bold text-sm flex items-center gap-2 min-h-[48px]"
      >
        <span className="w-6 h-6 rounded-full bg-[#f5b700] text-[#001f3f] text-xs font-extrabold flex items-center justify-center" aria-hidden="true">
          NG
        </span>
        <span>Guide & Help</span>
      </button>
    </div>
  );
}
