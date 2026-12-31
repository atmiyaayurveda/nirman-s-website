"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { DocumentTitle } from "@/components/DocumentTitle";
import { DiyaProgress } from "@/components/DiyaProgress";
import { SampleBadge } from "@/components/SampleBadge";
import { STAGES, type StageKey } from "@/data/sections";
import { dailyProgress, useNirmaan } from "@/lib/nirmaanStore";
import { greetingForHour } from "@/lib/progress";

const TABS = ["Today", "Week", "Month", "Checklists", "Homework", "Reminders", "Goals", "Tasks", "Guide", "Latest Updates", "Progress & Rewards"] as const;

export default function DashboardPage() {
  const store = useNirmaan();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Today");
  const [view, setView] = useState<"overview" | "planner">("overview");
  const child = store.activeChild;
  const hour = new Date().getHours();

  if (!store.parentSignedIn) {
    return (
      <PageShell title="Parent Account" tagline="Log in to open the family planner.">
        <div className="flex flex-wrap gap-3">
          <Link href="/auth/login" className="btn btn-primary">Log in</Link>
          <Link href="/auth/signup" className="btn btn-secondary">Sign up</Link>
          <button type="button" className="btn btn-secondary" onClick={store.viewSampleFamily}>View sample family</button>
        </div>
      </PageShell>
    );
  }

  const progress = child ? dailyProgress(store.tasks, child.id) : { done: 0, total: 0 };
  const childTasks = store.tasks.filter((t) => t.childId === child?.id);
  const pending = childTasks.filter((t) => t.done && !t.approved);

  return (
    <div className="lg:grid lg:grid-cols-[240px_1fr] min-h-[70vh]">
      <aside className="bg-[var(--maroon)] text-[var(--ivory)] p-5 space-y-4">
        <p className="text-[var(--gold-light)] text-sm">Parent Account</p>
        <button type="button" className="block min-h-11" onClick={() => setView("overview")}>Overview</button>
        <p className="text-xs tracking-widest text-[var(--gold-light)]">FAMILY</p>
        <button type="button" className="block min-h-11" onClick={() => setView("planner")}>Planner & Tracker</button>
        <Link href="/family-time" className="block min-h-11">Family Time</Link>
        <Link href="/games/make-your-own" className="block min-h-11">Make Your Own</Link>
        <p className="text-xs tracking-widest text-[var(--gold-light)]">LEARNING & PLAY</p>
        <Link href="/cards" className="block min-h-11">Cards</Link>
        <Link href="/stories" className="block min-h-11">Stories</Link>
        <Link href="/weekly-challenge" className="block min-h-11">Weekly Challenge</Link>
        <Link href="/rewards" className="block min-h-11">Rewards</Link>
        <p className="text-xs tracking-widest text-[var(--gold-light)]">TOGETHER</p>
        <Link href="/friends-circle" className="block min-h-11">Friends Circle</Link>
        <Link href="/collab" className="block min-h-11">Collab</Link>
        <p className="text-xs tracking-widest text-[var(--gold-light)]">ACCOUNT</p>
        <Link href="/privacy-safety" className="block min-h-11">Privacy & Safety</Link>
        <Link href="/settings" className="block min-h-11">Settings</Link>
        <p className="text-xs text-[var(--gold-light)] pt-4">Private by design. No ads. No tracking of children.</p>
      </aside>

      <div className="p-5 sm:p-8 space-y-6">
        <DocumentTitle title="Parent Account" />
        <div className="flex flex-wrap justify-between gap-4">
          <div>
            <p className="text-sm text-[var(--gold-text)]">Parent Account · Overview</p>
            <h1 className="text-4xl">{greetingForHour(hour)}, {store.parent?.name.split(" ")[0]}</h1>
            {store.sampleMode && <SampleBadge />}
          </div>
          <div className="flex flex-wrap gap-2">
            {store.children.map((c) => (
              <button key={c.id} type="button" onClick={() => store.setActiveChild(c.id)} className={`min-h-11 px-3 rounded-full border ${store.activeChildId === c.id ? "bg-[var(--sandalwood)]" : "bg-[var(--cotton)]"}`}>
                {c.firstName} · {c.stage}
              </button>
            ))}
          </div>
        </div>

        {view === "overview" && child && (
          <>
            <section className="rounded-[22px] bg-[var(--maroon)] text-[var(--ivory)] p-6 pattern-panel">
              <p className="text-[var(--gold-light)]">Today&apos;s brief · {child.firstName}</p>
              <h2 className="text-3xl text-[var(--ivory)] mt-2">A steady day. {pending.length} task{pending.length === 1 ? "" : "s"} waiting for approval.</h2>
              <div className="mt-4"><DiyaProgress done={progress.done} total={progress.total} label="Today's Progress" tone="onMaroon" /></div>
            </section>
            <div className="grid md:grid-cols-2 gap-4">
              <section className="card p-5">
                <h2 className="text-2xl">Approvals</h2>
                {pending.length === 0 ? <p className="text-sm text-[var(--brown)]">No tasks waiting.</p> : pending.map((t) => (
                  <div key={t.id} className="flex justify-between items-center py-2">
                    <span>{t.title}</span>
                    <button type="button" className="btn btn-primary" onClick={() => store.approveTask(t.id)}>Approve</button>
                  </div>
                ))}
              </section>
              <section className="card p-5">
                <h2 className="text-2xl">Family Time</h2>
                <p className="text-sm text-[var(--brown)]">Ten minutes together today.</p>
                <Link href="/family-time" className="btn btn-primary mt-3">Open Family Time</Link>
              </section>
            </div>
          </>
        )}

        {view === "planner" && child && <Planner childStage={child.stage} tab={tab} setTab={setTab} />}
      </div>
    </div>
  );
}

function Planner({ childStage, tab, setTab }: { childStage: StageKey; tab: (typeof TABS)[number]; setTab: (t: (typeof TABS)[number]) => void }) {
  const store = useNirmaan();
  const child = store.activeChild!;
  const childTasks = store.tasks.filter((t) => t.childId === child.id);
  const progress = dailyProgress(store.tasks, child.id);
  const monthDays = useMemo(() => {
    const now = new Date();
    const first = new Date(now.getFullYear(), now.getMonth(), 1);
    const days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    return { start: first.getDay(), days };
  }, []);

  return (
    <section className="space-y-4">
      <h2 className="text-3xl">Planner & Tracker</h2>
      <p className="text-[var(--brown)]">Lakshya Quest: plan your day, track your progress, grow every day.</p>
      <DiyaProgress done={progress.done} total={progress.total} label="Today's Progress" />
      <p className="text-sm">Stage layout: {STAGES.find((s) => s.stage === childStage)?.lead}. Stickers, approvals and Goals stay labelled Sample until the owner decides.</p>
      <div className="flex flex-wrap gap-2">
        {TABS.map((item) => (
          <button key={item} type="button" onClick={() => setTab(item)} className={`min-h-11 px-3 rounded-full border ${tab === item ? "bg-[var(--maroon)] text-[var(--ivory)]" : "bg-[var(--cotton)]"}`}>
            {item}
          </button>
        ))}
      </div>

      {tab === "Today" && (
        <div className="space-y-3">
          {(childStage === "Playgroup" || childStage === "Kindergarten" || childStage === "Pre-primary") && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {["Wake up", "Brush teeth", "Breakfast", "Story time"].map((label) => (
                <div key={label} className="card p-4 text-center" style={{ background: "var(--stage-tint)" }}>{label}</div>
              ))}
            </div>
          )}
          {childTasks.map((task) => (
            <label key={task.id} className="card p-4 flex items-center gap-3">
              <input type="checkbox" checked={task.done} onChange={() => store.toggleTaskDone(task.id)} className="w-5 h-5" />
              <span>{task.time} · {task.title}</span>
            </label>
          ))}
        </div>
      )}

      {tab === "Week" && (
        <div className="grid grid-cols-7 gap-2">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
            <div key={d} className="card p-3 text-center text-sm">{d}</div>
          ))}
        </div>
      )}

      {tab === "Month" && (
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: monthDays.start }).map((_, i) => <div key={`e-${i}`} />)}
          {Array.from({ length: monthDays.days }).map((_, i) => (
            <div key={i} className="card p-2 min-h-16 text-sm">{i + 1}</div>
          ))}
        </div>
      )}

      {tab === "Checklists" && store.checklists.filter((c) => c.childId === child.id).map((item) => (
        <label key={item.id} className="card p-4 flex gap-3"><input type="checkbox" checked={item.done} onChange={() => store.toggleChecklist(item.id)} />{item.title}</label>
      ))}

      {tab === "Homework" && store.homework.filter((h) => h.childId === child.id).map((item) => (
        <div key={item.id} className="card p-4">{item.subject}: {item.title} · due {item.due}</div>
      ))}

      {tab === "Reminders" && store.reminders.filter((r) => r.childId === child.id).map((item) => (
        <div key={item.id} className="card p-4">{item.time} · {item.title} · {item.repeat}</div>
      ))}

      {tab === "Goals" && store.goals.filter((g) => g.childId === child.id).map((item) => (
        <div key={item.id} className="card p-4">{item.title} · {item.progress} of {item.target} <SampleBadge /></div>
      ))}

      {tab === "Tasks" && childTasks.filter((t) => ["Manners", "Values", "Creativity"].includes(t.category) || t.title.toLowerCase().includes("kind")).map((task) => (
        <div key={task.id} className="card p-4">{task.title}</div>
      ))}

      {tab === "Guide" && (
        <ul className="card p-5 space-y-2">
          <li><Link href="/stories">Read today&apos;s story</Link></li>
          <li><Link href="/family-time">Try Family Time</Link></li>
          <li><Link href="/cards">Open a value card</Link></li>
          <li><Link href="/activities">Choose one activity</Link></li>
        </ul>
      )}

      {tab === "Latest Updates" && <p className="card p-5">Sample: Gratitude Week is the current weekly theme.</p>}

      {tab === "Progress & Rewards" && <DiyaProgress done={progress.done} total={progress.total} label="Progress" />}

      <form
        className="card p-4 grid sm:grid-cols-4 gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const weekday = (form.elements.namedItem("weekday") as HTMLInputElement).value;
          const start = (form.elements.namedItem("start") as HTMLInputElement).value;
          const end = (form.elements.namedItem("end") as HTMLInputElement).value;
          const label = (form.elements.namedItem("label") as HTMLInputElement).value;
          store.addTiming({ childId: child.id, weekday, start, end, label });
        }}
      >
        <h3 className="sm:col-span-4 text-xl">School and class timings</h3>
        <input name="weekday" placeholder="Weekday" className="min-h-11 px-3 rounded-xl border" required />
        <input name="start" placeholder="Start" className="min-h-11 px-3 rounded-xl border" required />
        <input name="end" placeholder="End" className="min-h-11 px-3 rounded-xl border" required />
        <input name="label" placeholder="School or class" className="min-h-11 px-3 rounded-xl border" required />
        <button className="btn btn-primary sm:col-span-4" type="submit">Save timing</button>
        {store.timings.filter((t) => t.childId === child.id).map((t) => (
          <p key={t.id} className="sm:col-span-4 text-sm">{t.weekday}: {t.start}–{t.end} · {t.label}</p>
        ))}
      </form>
    </section>
  );
}
