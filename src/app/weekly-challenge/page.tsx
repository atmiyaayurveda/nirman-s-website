"use client";

import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { DiyaProgress } from "@/components/DiyaProgress";
import { useNirmaan, weeklyProgress } from "@/lib/nirmaanStore";

export default function WeeklyChallengePage() {
  const store = useNirmaan();
  const child = store.activeChild;
  const progress = child ? weeklyProgress(store.weekly, child.id) : { done: 0, total: 3 };
  const state = child ? store.weekly[child.id] : undefined;

  return (
    <PageShell title="Weekly Challenge" eyebrow="Section 8" sample tagline="One theme a week.">
      <article className="card p-8 arch max-w-2xl">
        <p className="text-sm text-[var(--gold-text)]">This week</p>
        <h2 className="text-4xl">Gratitude Week</h2>
        <p className="mt-2">Story, value card, activity, then a badge.</p>
      </article>
      <DiyaProgress done={progress.done} total={progress.total} label="Weekly Progress" emptyLabel="No challenge this week" />
      <ol className="grid md:grid-cols-4 gap-3">
        <li className="card p-4"><Link href="/stories/gratitude-lamp">1. Story</Link>{state?.story ? " · done" : ""}</li>
        <li className="card p-4"><Link href="/cards">2. Value card</Link>{state?.card ? " · done" : ""}</li>
        <li className="card p-4"><Link href="/activities/make-and-do">3. Activity</Link>{state?.activity ? " · done" : ""}</li>
        <li className="card p-4">4. Badge {child?.badges.includes("Gratitude Week") ? "· awarded" : ""}</li>
      </ol>
      {child && (
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-secondary" onClick={() => store.markWeekly(child.id, "story")}>Mark story done</button>
          <button type="button" className="btn btn-secondary" onClick={() => store.markWeekly(child.id, "card")}>Mark card done</button>
          <button type="button" className="btn btn-secondary" onClick={() => store.markWeekly(child.id, "activity")}>Mark activity done</button>
          <button type="button" className="btn btn-primary" onClick={() => store.addTask({ childId: child.id, title: "Gratitude Week tasks", timeSlot: "Evening", time: "18:00", category: "Values", stars: 10 })}>Add to planner</button>
        </div>
      )}
      <p className="text-sm text-[var(--brown)]">Suggested badge rule, to confirm: the badge is awarded when the story, the value card and the activity are all marked complete.</p>
      <p><Link href="/family-time" className="underline">Family Time</Link> · <Link href="/healthy-habits" className="underline">Healthy Habits</Link> · <Link href="/rewards" className="underline">Rewards</Link></p>
    </PageShell>
  );
}
