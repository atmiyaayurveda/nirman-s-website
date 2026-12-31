"use client";

import { use, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { EXPERIMENTS, GAMES, QUIZZES } from "@/data/content";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function GameItemPage({ params }: { params: Promise<{ item: string }> }) {
  const { item } = use(params);
  const game = GAMES.find((g) => g.slug === item);
  const quiz = QUIZZES.find((q) => q.slug === item);
  const experiment = EXPERIMENTS.find((e) => e.slug === item);
  const store = useNirmaan();
  const [index, setIndex] = useState(0);
  const [note, setNote] = useState("");
  const [picked, setPicked] = useState<number | null>(null);
  const [order, setOrder] = useState(["Wake up", "Brush teeth", "Breakfast"]);
  const [hint, setHint] = useState("");

  if (quiz) {
    const q = quiz.questions[index];
    const done = index >= quiz.questions.length;
    return (
      <PageShell title={quiz.title} sample>
        {!done ? (
          <div className="card p-6 space-y-3">
            <p>{q.q}</p>
            {q.options.map((opt, i) => (
              <button key={opt} type="button" className="card p-3 w-full text-left" onClick={() => setPicked(i)}>{opt}</button>
            ))}
            {picked !== null && <p>{picked === q.answer ? "Well done. " : "Good try. "}{q.explain}</p>}
            {picked !== null && <button type="button" className="btn btn-primary" onClick={() => { setIndex((n) => n + 1); setPicked(null); }}>Next</button>}
          </div>
        ) : (
          <div className="card p-6">
            <p>You finished with care. Try again whenever you like.</p>
            <button type="button" className="btn btn-secondary mt-3" onClick={() => setIndex(0)}>Retry</button>
          </div>
        )}
      </PageShell>
    );
  }

  if (experiment) {
    return (
      <PageShell title={experiment.title} sample>
        <div className="card p-6 space-y-3">
          {(experiment.stage === "Primary" || experiment.stage === "Secondary") && (
            <label className="block">Prediction
              <textarea className="mt-1 w-full min-h-24 p-3 rounded-xl border" value={note} onChange={(e) => setNote(e.target.value)} />
            </label>
          )}
          <p>{experiment.prompt}</p>
          <p><strong>What did you notice?</strong> {experiment.notice}</p>
        </div>
      </PageShell>
    );
  }

  if (!game) return <PageShell title="Games & Quiz"><p>Item not found.</p></PageShell>;

  return (
    <PageShell title={game.title} sample tagline={game.summary}>
      <div className="card p-6 space-y-3">
        {game.slug === "manners-match" && (
          <>
            <p>Match: a plate of food</p>
            <button type="button" className="btn btn-secondary" onClick={() => setHint("Yes. Thank you fits a meal.")}>Thank you</button>
            <button type="button" className="btn btn-secondary" onClick={() => setHint("Hint: think about a meal someone made.")}>Sorry</button>
          </>
        )}
        {game.slug === "morning-order" && (
          <>
            <p>Put these in order. No timer.</p>
            {order.map((step) => <p key={step} className="card p-3">{step}</p>)}
            <button type="button" className="btn btn-secondary" onClick={() => setOrder(["Wake up", "Brush teeth", "Breakfast"])}>Show a calm order</button>
          </>
        )}
        {game.slug === "honest-choice" && (
          <>
            <p>You find a wallet near the school gate.</p>
            <button type="button" className="btn btn-primary" onClick={() => setHint("You take it to a teacher. That is the honest choice.")}>Give it to a teacher</button>
            <button type="button" className="btn btn-secondary" onClick={() => setHint("Hint: the owner will be looking for it.")}>Keep it</button>
          </>
        )}
        {hint && <p>{hint}</p>}
        <p className="text-sm text-[var(--brown)]">Encouragement, not a ranking. No lives and no rush timer.</p>
        {store.activeChild && <button type="button" className="btn btn-primary" onClick={() => store.awardBadge(store.activeChild!.id, "Calm Player")}>Save encouragement</button>}
      </div>
    </PageShell>
  );
}
