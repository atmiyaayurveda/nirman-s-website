"use client";

import { useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { CARD_SETS } from "@/data/content";

export default function CardsPage() {
  const [setId, setSetId] = useState(CARD_SETS[0].id);
  const [size, setSize] = useState(15);
  const [revealed, setRevealed] = useState(false);
  const deck = CARD_SETS.find((d) => d.id === setId) || CARD_SETS[0];

  return (
    <PageShell title="Card Section" eyebrow="Section 3" sample tagline="Health, Inspirational, Educational and Motivational cards.">
      <div className="flex flex-wrap gap-2">
        {CARD_SETS.map((d) => (
          <button key={d.id} type="button" className={`min-h-11 px-4 rounded-full border ${setId === d.id ? "bg-[var(--maroon)] text-[var(--ivory)]" : ""}`} onClick={() => { setSetId(d.id); setRevealed(false); }}>{d.type}</button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {deck.sizes.map((n) => (
          <button key={n} type="button" className={`min-h-11 px-3 rounded-full border ${size === n ? "bg-[var(--sandalwood)]" : ""}`} onClick={() => setSize(n)}>{n} cards</button>
        ))}
      </div>
      <button type="button" className="btn btn-primary" onClick={() => setRevealed(true)}>Open card box</button>
      {revealed && (
        <div className="rounded-[22px] bg-[var(--wine)] p-6 text-[var(--ivory)]">
          <p className="text-[var(--gold-light)]">Concept design</p>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            {deck.demo.map((card) => (
              <article key={card.n} className="rounded-2xl bg-[var(--cotton)] text-[var(--ink)] p-4 border border-[var(--gold)]">
                <p className="text-xs text-[var(--gold-text)]">Free demo card {card.n}</p>
                <h2 className="text-xl mt-1">{card.heading}</h2>
                <p className="text-sm mt-2">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      )}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-5">
          <h2 className="text-2xl">Paid download</h2>
          <p>Placeholder. Pricing and payment are Open. No payment is taken on this site.</p>
        </div>
        <div className="card p-5">
          <h2 className="text-2xl">Hardcopy order</h2>
          <p>Placeholder for a printed {size}-card set in a maroon box. Ordering is Open.</p>
        </div>
      </div>
      <p><Link href={deck.link} className="underline">Related section</Link></p>
    </PageShell>
  );
}
