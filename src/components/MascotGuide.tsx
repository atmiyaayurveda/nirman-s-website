"use client";

import { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { dailyProgress, useNirmaan } from "@/lib/nirmaanStore";
import { flameStage } from "@/lib/progress";

const TIPS: Record<string, string> = {
  "/": "Welcome. Choose Parent Account or Kids' Home.",
  "/dashboard": "Today's Progress shows how many of today's tasks are done.",
  "/family-time": "Spend ten minutes together, then add the activity to the planner.",
  "/cards": "Open a free demo card, then talk about the value.",
  "/learning": "Watch a short video, or open Value Lessons.",
  "/learning/value-lessons": "Each lesson has five steps: Story, Choose, Learn, Try It, Remember.",
  "/stories": "Listen to a story, then talk about the question at the end.",
  "/games": "Play calmly. A hint is always available.",
  "/games/quiz": "Read each question, then read the short explanation.",
  "/games/experiments": "Change one thing, then say what you noticed.",
  "/games/make-your-own": "Make a quiz, match cards or a story path for your family.",
  "/activities": "Open an activity to see the numbered steps.",
  "/activities/make-and-do": "Gather the materials, then follow the steps with a grown-up.",
  "/weekly-challenge": "This week: story, value card, activity, then the badge.",
  "/rewards": "Stars and badges celebrate effort. A missed day does not take them away.",
  "/journaling": "Write one honest line. Journals stay private to the family.",
  "/notes": "Add a note for the family, or delete one you no longer need.",
  "/collab": "Experts connect only through parents, after vetting.",
  "/friends-circle": "Only parents create groups, after login and verification.",
  "/sports": "Sports teachers are vetted and connect through parents.",
  "/heroes": "Read an original story, then name the value it shows.",
  "/healthy-habits": "These are general wellness ideas, not medical advice.",
  "/kids": "Pick today's next step. A grown-up can help.",
};

export function MascotGuide() {
  const pathname = usePathname();
  const { hideMascot, activeChild, tasks, speakText, reduceMotion } = useNirmaan();
  const [open, setOpen] = useState(false);
  const progress = activeChild ? dailyProgress(tasks, activeChild.id) : { done: 0, total: 0 };
  const stage = flameStage(progress.done, progress.total);
  const tip = TIPS[pathname] || TIPS[Object.keys(TIPS).find((key) => pathname.startsWith(key) && key !== "/") || "/"] || "Take one steady step.";

  if (hideMascot) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 no-print max-w-[calc(100vw-2rem)]">
      {open && (
        <div role="dialog" aria-label={siteConfig.mascotGuideLabel} className="mb-3 w-[min(92vw,22rem)] card overflow-hidden">
          <div className="bg-[var(--maroon)] text-[var(--ivory)] px-4 py-3 flex items-center justify-between">
            <div className="font-semibold">{siteConfig.mascotGuideLabel}</div>
            <button type="button" className="min-h-11 min-w-11" onClick={() => setOpen(false)} aria-label="Close guide">
              Close
            </button>
          </div>
          <div className="p-4 space-y-3">
            <Image
              src="/images/mascot/elephant-diya-hero-placeholder-sm.jpg"
              alt="Concept placeholder of the baby elephant mascot holding a brass diya. Final art still to be drawn."
              width={160}
              height={160}
              className="mx-auto rounded-2xl"
            />
            <p className="text-sm text-[var(--brown)]">Concept placeholder. A designer will redraw the final art. The mascot name is still open.</p>
            <p className="text-sm">{tip}</p>
            <p className="text-sm text-[var(--brown)]">
              Daily flame: {stage === 1 ? "small" : stage === 2 ? "brighter" : "glowing"} · {progress.total ? `${progress.done} of ${progress.total} done` : "No tasks planned"}
            </p>
            <button type="button" className="btn btn-primary w-full" onClick={() => speakText(tip)}>
              Read aloud
            </button>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full bg-[var(--maroon)] text-[var(--ivory)] pl-1 pr-4 py-1 shadow-[var(--shadow-raised)] min-h-12"
      >
        <Image
          src="/images/mascot/elephant-diya-hero-placeholder-sm.jpg"
          alt=""
          width={44}
          height={44}
          className={`rounded-full ${reduceMotion ? "" : ""}`}
        />
        <span className="hidden sm:inline text-sm font-semibold">{siteConfig.helpLabel}</span>
      </button>
    </div>
  );
}
