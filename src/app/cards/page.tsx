"use client";

import React, { useState } from "react";
import { CARD_DECKS } from "@/data/nirmaanSections";
import { SubjectArtwork } from "@/components/VisualSceneArt";

export default function CardsSectionPage() {
  const [selectedDeckId, setSelectedDeckId] = useState(CARD_DECKS[0].id);
  const [selectedSize, setSelectedSize] = useState(15);
  const [orderNotice, setOrderNotice] = useState("");

  const deck = CARD_DECKS.find((d) => d.id === selectedDeckId) || CARD_DECKS[0];

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 space-y-2">
        <div className="text-xs font-bold text-[#f5b700]">Nirmaan Section 2 | Free 1 to 3 Card Demo</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Card Section</h1>
        <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
          Playing-card sized decks for Health, Value Education, Science, and Motivation in sets of 11, 15, 21, or 30 cards. Card artwork, pricing, and hardcopy ordering remain open for final planning.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {CARD_DECKS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setSelectedDeckId(d.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold min-h-[42px] ${
              selectedDeckId === d.id
                ? "bg-[#001f3f] text-white"
                : "bg-white border border-[#e5dec9] text-[#001f3f]"
            }`}
          >
            {d.title}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-[#e5dec9] pb-4">
          <div>
            <div className="text-xs font-bold text-[#92400e]">{deck.category} | Free Demo Cards</div>
            <h2 className="font-display text-2xl font-bold text-[#001f3f]">{deck.title}</h2>
            <p className="text-sm text-slate-700 mt-1">{deck.summary}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#001f3f]">Set Size:</span>
            {deck.setSizes.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  selectedSize === sz ? "bg-[#f5b700] text-[#001f3f]" : "bg-[#faf7e8] border border-[#e5dec9]"
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {deck.demoCards.map((card) => (
            <div key={card.number} className="bg-[#fffff0] border-2 border-[#001f3f] rounded-2xl p-5 flex flex-col justify-between gap-3">
              <div className="flex justify-between items-center text-xs font-extrabold text-[#92400e]">
                <span>Demo Card #{card.number}</span>
                <span>{deck.category}</span>
              </div>
              <SubjectArtwork subject={deck.category === "Educational" ? "Engineering" : "Nature"} label={card.heading} />
              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-bold text-[#001f3f]">{card.heading}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{card.body}</p>
              </div>
              <div className="text-xs font-semibold text-slate-500">Nirmaan Deck (Sample Card)</div>
            </div>
          ))}
        </div>

        <div className="bg-[#faf7e8] p-4 rounded-xl border border-[#e5dec9] flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-[#001f3f]">
            Full {selectedSize}-card download and hardcopy gift deck ordering are marked open in the build brief.
          </div>
          <button
            type="button"
            onClick={() =>
              setOrderNotice(`Saved interest for "${deck.title}" (${selectedSize}-card set). Payment & shipping options are pending owner confirmation.`)
            }
            className="bg-[#001f3f] text-white font-bold px-4 py-2.5 rounded-xl text-xs min-h-[40px]"
          >
            Request Hardcopy / Full Deck Notice
          </button>
        </div>

        {orderNotice && <p className="text-sm font-semibold text-emerald-900 bg-emerald-50 p-3 rounded-xl">{orderNotice}</p>}
      </div>
    </div>
  );
}
