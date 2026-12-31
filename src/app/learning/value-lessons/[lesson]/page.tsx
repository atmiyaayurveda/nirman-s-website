"use client";

import { use, useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { VALUE_LESSONS } from "@/data/content";
import { useNirmaan } from "@/lib/nirmaanStore";

const STEPS = ["Story", "Choose", "Learn", "Try It", "Remember"] as const;

export default function LessonPage({ params }: { params: Promise<{ lesson: string }> }) {
  const { lesson } = use(params);
  const data = VALUE_LESSONS.find((l) => l.slug === lesson);
  const store = useNirmaan();
  const [step, setStep] = useState<(typeof STEPS)[number]>("Story");
  const [choice, setChoice] = useState<string | null>(null);
  if (!data) return <PageShell title="Value Lessons"><p>Lesson not found.</p></PageShell>;
  const childId = store.activeChild?.id || "guest";
  const saved = store.lessons[`${childId}:${data.slug}`] || [];

  return (
    <PageShell title={data.title} sample tagline={`${data.stage} · ${data.value}`}>
      <div className="flex flex-wrap gap-2">
        {STEPS.map((item) => (
          <button key={item} type="button" className={`min-h-11 px-3 rounded-full border ${step === item ? "bg-[var(--maroon)] text-[var(--ivory)]" : ""}`} onClick={() => setStep(item)}>{item}</button>
        ))}
      </div>
      <article className="card p-6 space-y-3">
        {step === "Story" && <p className="text-lg">{data.story}</p>}
        {step === "Choose" && data.choices.map((c) => (
          <button key={c.id} type="button" className="card p-4 w-full text-left" onClick={() => setChoice(c.id)}>
            <strong>{c.label}</strong>
            {choice === c.id && <p className="mt-2">{c.result}</p>}
          </button>
        ))}
        {step === "Learn" && <p>{data.learn}</p>}
        {step === "Try It" && (
          <>
            <p>{data.tryIt}</p>
            <button type="button" className="btn btn-primary" onClick={() => {
              store.markLessonStep(childId, data.slug, "Try It");
              if (store.activeChild) store.addTask({ childId: store.activeChild.id, title: `Try It: ${data.title}`, timeSlot: "Evening", time: "18:30", category: "Values", stars: 10 });
            }}>Mark done and add to planner</button>
          </>
        )}
        {step === "Remember" && (
          <ul className="list-disc pl-5">{data.remember.map((q) => <li key={q}>{q}</li>)}</ul>
        )}
        <button type="button" className="btn btn-secondary" onClick={() => store.speakText(`${step}. ${data.story}`)}>Read aloud</button>
        <button type="button" className="btn btn-primary" onClick={() => store.markLessonStep(childId, data.slug, step)}>Save step</button>
        <p className="text-sm text-[var(--brown)]">Saved steps: {saved.join(", ") || "none yet"}</p>
      </article>
      {store.parentSignedIn && (
        <aside className="card p-5">
          <h2 className="text-2xl">Parent Notes</h2>
          <p>{data.parentNotes}</p>
        </aside>
      )}
      <p>
        <Link href={`/stories/${data.relatedStory}`} className="underline">Related story</Link> ·{" "}
        <Link href="/cards" className="underline">Value card</Link> ·{" "}
        <Link href="/weekly-challenge" className="underline">Weekly Challenge</Link>
      </p>
    </PageShell>
  );
}
