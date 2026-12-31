"use client";

import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { GamesTabs } from "@/components/GamesTabs";
import { QUIZZES } from "@/data/content";

export default function QuizListPage() {
  return (
    <PageShell title="Games & Quiz" sample tagline="Short quizzes with a kind explanation after each answer.">
      <GamesTabs />
      <div className="grid md:grid-cols-2 gap-4">
        {QUIZZES.map((quiz) => (
          <Link key={quiz.slug} href={`/games/${quiz.slug}`} className="card p-5">
            <p className="text-sm text-[var(--gold-text)]">{quiz.stage} · {quiz.value}</p>
            <h2 className="text-2xl">{quiz.title}</h2>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
