"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GAMES_CATALOG } from "@/data/gamesCatalog";
import { PLAYBOOKS_CATALOG } from "@/data/playbooksCatalog";
import { BUILDER_TEMPLATES } from "@/data/builderTemplates";
import { DIY_GUIDES } from "@/data/diyAndServices";
import { NIRMAAN_FLOWCHART_SECTIONS, STAGE_DESCRIPTIONS } from "@/data/nirmaanSections";
import { useNirmaan, type LanguageCode, type StageKey } from "@/lib/nirmaanStore";

const HERO_COPY: Record<LanguageCode, { titlePre: string; titleAccent: string; sub: string; ctaPlay: string; ctaBuild: string; ctaBooks: string; ctaServices: string; ctaDiy: string }> = {
  EN: {
    titlePre: "Learning,",
    titleAccent: "gamified!",
    sub: "Tap your destination.",
    ctaPlay: "Play free",
    ctaBuild: "Build free",
    ctaBooks: "See Playbooks",
    ctaServices: "See services ->",
    ctaDiy: "Open the workshop",
  },
  ES: {
    titlePre: "Aprender,",
    titleAccent: "gamificado!",
    sub: "Elige tu destino.",
    ctaPlay: "Jugar gratis",
    ctaBuild: "Crear gratis",
    ctaBooks: "Ver Playbooks",
    ctaServices: "Ver servicios ->",
    ctaDiy: "Abrir taller DIY",
  },
  PT: {
    titlePre: "Aprender,",
    titleAccent: "gamificado!",
    sub: "Escolha seu destino.",
    ctaPlay: "Jogar gratis",
    ctaBuild: "Criar gratis",
    ctaBooks: "Ver Playbooks",
    ctaServices: "Ver servicos ->",
    ctaDiy: "Abrir oficina DIY",
  },
  DE: {
    titlePre: "Lernen,",
    titleAccent: "spielerisch!",
    sub: "Wahle dein Ziel.",
    ctaPlay: "Gratis spielen",
    ctaBuild: "Gratis bauen",
    ctaBooks: "Playbooks ansehen",
    ctaServices: "Services ansehen ->",
    ctaDiy: "Werkstatt offnen",
  },
};

export default function HomePage() {
  const { language, children, activeChildId, setActiveChild, localPlayMinutes, completedGames } = useNirmaan();
  const [previewStage, setPreviewStage] = useState<StageKey>("Primary");
  const copy = HERO_COPY[language] || HERO_COPY.EN;

  const activeStageMeta =
    STAGE_DESCRIPTIONS.find((s) => s.stage === previewStage) || STAGE_DESCRIPTIONS[3];
  const stageGames = GAMES_CATALOG.filter((g) => g.stageTag === previewStage).slice(0, 3);
  const fallbackGames = stageGames.length > 0 ? stageGames : GAMES_CATALOG.slice(0, 3);
  const activeChild = children.find((c) => c.id === activeChildId) || children[0];

  const groupedSections = NIRMAAN_FLOWCHART_SECTIONS.reduce<
    Record<string, typeof NIRMAAN_FLOWCHART_SECTIONS>
  >((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="flex flex-col">
      {/* Lesson2Play-Style Centered Hero + 5-Card Bento Destination Grid in Nirmaan Palette */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#faf7e8] via-[#fffff0] to-white py-10 md:py-14 px-4 sm:px-6 border-b border-[#e5dec9]">
        {/* Decorative floating academic watermarks (subtle, high contrast safe) */}
        <span aria-hidden="true" className="pointer-events-none select-none hidden md:block absolute top-14 left-12 text-5xl font-black text-[#001f3f]/10 -rotate-12">A</span>
        <span aria-hidden="true" className="pointer-events-none select-none hidden md:block absolute top-44 right-24 text-5xl font-black text-[#92400e]/10 rotate-12">pi</span>
        <span aria-hidden="true" className="pointer-events-none select-none hidden md:block absolute bottom-40 left-16 text-5xl font-black text-[#001f3f]/10 rotate-12">?</span>
        <span aria-hidden="true" className="pointer-events-none select-none hidden md:block absolute bottom-28 right-12 text-5xl font-black text-[#001f3f]/10 -rotate-6">+</span>

        <div className="max-w-5xl mx-auto space-y-8 relative z-10">
          {/* Top Centered Isometric Emblem + Headline + Live Proof Pills */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#001f3f] border-2 border-[#f5b700] shadow-lg mx-auto">
              <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
                <polygon points="24,6 42,15 24,24 6,15" fill="#f5b700" />
                <polygon points="6,15 24,24 24,42 6,33" fill="#38bdf8" />
                <polygon points="42,15 24,24 24,42 42,33" fill="#fb7185" />
                <text x="24" y="18" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#001f3f">N</text>
              </svg>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-[#001f3f]">
                {copy.titlePre}{" "}
                <span className="text-[#92400e]">{copy.titleAccent}</span>
              </h1>
              <p className="text-base sm:text-lg font-medium text-slate-700">{copy.sub}</p>
            </div>

            {/* Facts counted from the catalogue. Do not add visitor numbers unless they are real. */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 text-xs sm:text-sm font-bold text-[#001f3f]">
              <span className="bg-white border border-[#e5dec9] px-3.5 py-1.5 rounded-full shadow-sm inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" aria-hidden="true" />
                <span>Playgroup to 10th Standard</span>
              </span>
              <span className="bg-white border border-[#e5dec9] px-3.5 py-1.5 rounded-full shadow-sm inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#f5b700]" aria-hidden="true" />
                <span>{GAMES_CATALOG.length} games and labs</span>
              </span>
              <span className="bg-white border border-[#e5dec9] px-3.5 py-1.5 rounded-full shadow-sm">
                {PLAYBOOKS_CATALOG.length} interactive Playbooks
              </span>
            </div>
          </div>

          {/* 2 + 1 + 2 Bento Destination Grid matching Lesson2Play Screenshot */}
          <div className="space-y-5">
            {/* Row 1: PLAY + BUILD */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Card 1: PLAY */}
              <div className="bg-[#e0f2fe] rounded-3xl border-2 border-[#001f3f] p-6 sm:p-7 flex flex-col justify-between gap-5 overflow-hidden shadow-md">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-7 space-y-3">
                    <span className="inline-block bg-white border border-[#001f3f] text-[#001f3f] text-xs font-extrabold px-3 py-1 rounded-full">
                      PLAY
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#001f3f] leading-tight">
                      Free learning games &amp; labs
                    </h2>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      Physics, chemistry, biology, reading, math, history. Play all {GAMES_CATALOG.length} active labs and games with no barrier.
                    </p>
                  </div>
                  <div className="col-span-5">
                    <img
                      src="/images/dest-games-labs.jpg"
                      alt="3D STEM labs bench preview"
                      width={640}
                      height={360}
                      className="w-full h-36 object-cover rounded-2xl border-2 border-[#001f3f] shadow rotate-2"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/games"
                    className="bg-white hover:bg-[#fffff0] text-[#001f3f] border-2 border-[#001f3f] font-extrabold px-5 py-2.5 rounded-full text-sm min-h-[42px] inline-flex items-center shadow-sm"
                  >
                    {copy.ctaPlay} &gt;
                  </Link>
                  <Link
                    href="/play/biology-workshop"
                    className="text-xs font-extrabold text-[#001f3f] underline"
                  >
                    Try Biology Workshop (33 labs)
                  </Link>
                </div>
              </div>

              {/* Card 2: BUILD */}
              <div className="bg-[#fef3c7] rounded-3xl border-2 border-[#001f3f] p-6 sm:p-7 flex flex-col justify-between gap-5 overflow-hidden shadow-md">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-7 space-y-3">
                    <span className="inline-block bg-white border border-[#001f3f] text-[#001f3f] text-xs font-extrabold px-3 py-1 rounded-full">
                      BUILD
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#001f3f] leading-tight">
                      Turn your lesson into a game
                    </h2>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      Type your questions, pick one of {BUILDER_TEMPLATES.length} templates, share one link. 2 minutes, no tech skills.
                    </p>
                  </div>
                  <div className="col-span-5">
                    <img
                      src="/images/dest-builder-robopup.jpg"
                      alt="RoboPup game builder preview"
                      width={640}
                      height={360}
                      className="w-full h-36 object-cover rounded-2xl border-2 border-[#001f3f] shadow -rotate-2"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/builder"
                    className="bg-white hover:bg-[#fffff0] text-[#001f3f] border-2 border-[#001f3f] font-extrabold px-5 py-2.5 rounded-full text-sm min-h-[42px] inline-flex items-center shadow-sm"
                  >
                    {copy.ctaBuild}
                  </Link>
                  <Link
                    href="/demo/word-factory"
                    className="text-xs font-extrabold text-[#92400e] underline"
                  >
                    Word Factory Demo
                  </Link>
                </div>
              </div>
            </div>

            {/* Row 2: PLAYBOOKS Full Width Horizontal Card */}
            <div className="bg-[#ffe4e6] rounded-3xl border-2 border-[#001f3f] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-md">
              <div className="lg:col-span-6 space-y-3">
                <span className="inline-block bg-white border border-[#001f3f] text-[#001f3f] text-xs font-extrabold px-3 py-1 rounded-full">
                  PLAYBOOKS
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#001f3f]">
                  {PLAYBOOKS_CATALOG.length} interactive textbooks
                </h2>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed max-w-xl">
                  Play the lesson, run the lab, pass the test. 210 chapters across 6 subjects, for ages 11 to 16.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <Link
                    href="/playbooks"
                    className="bg-white hover:bg-[#fffff0] text-[#001f3f] border-2 border-[#001f3f] font-extrabold px-5 py-2.5 rounded-full text-sm min-h-[42px] inline-flex items-center shadow-sm"
                  >
                    {copy.ctaBooks}
                  </Link>
                  <Link
                    href="/playbooks/math-1-number-ratios-and-percents"
                    className="text-xs font-extrabold text-[#001f3f] underline"
                  >
                    Open Chapter 1 Sample
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6">
                <img
                  src="/images/dest-playbooks-library.jpg"
                  alt="30 Interactive Playbooks open textbook preview"
                  width={1280}
                  height={720}
                  className="w-full h-44 sm:h-48 object-cover rounded-2xl border-2 border-[#001f3f] shadow-lg"
                />
              </div>
            </div>

            {/* Row 3: COMMISSION + DIY */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Card 4: COMMISSION */}
              <div className="bg-[#ede9fe] rounded-3xl border-2 border-[#001f3f] p-6 sm:p-7 flex flex-col justify-between gap-5 overflow-hidden shadow-md">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-7 space-y-3">
                    <span className="inline-block bg-white border border-[#001f3f] text-[#001f3f] text-xs font-extrabold px-3 py-1 rounded-full">
                      COMMISSION
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#001f3f] leading-tight">
                      Custom games for your curriculum
                    </h2>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      For publishers, schools and training companies. Serious projects &amp; LMS readiness.
                    </p>
                  </div>
                  <div className="col-span-5">
                    <img
                      src="/images/adventure-safari-world.jpg"
                      alt="Custom curriculum worlds preview"
                      width={640}
                      height={360}
                      className="w-full h-36 object-cover rounded-2xl border-2 border-[#001f3f] shadow rotate-1"
                    />
                  </div>
                </div>
                <div>
                  <Link
                    href="/services"
                    className="bg-white hover:bg-[#fffff0] text-[#001f3f] border-2 border-[#001f3f] font-extrabold px-5 py-2.5 rounded-full text-sm min-h-[42px] inline-flex items-center shadow-sm"
                  >
                    {copy.ctaServices}
                  </Link>
                </div>
              </div>

              {/* Card 5: DIY (Deep Navy Blueprint Card) */}
              <div className="bg-[#001f3f] text-white rounded-3xl border-2 border-[#001f3f] p-6 sm:p-7 flex flex-col justify-between gap-5 overflow-hidden shadow-md">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-7 space-y-3">
                    <span className="inline-block bg-white/15 border border-[#f5b700] text-[#f5b700] text-xs font-extrabold px-3 py-1 rounded-full">
                      DIY
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                      Make it yourself
                    </h2>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      How 3D textbooks and labs are built with AI. {DIY_GUIDES.length} free step-by-step guides.
                    </p>
                  </div>
                  <div className="col-span-5">
                    <img
                      src="/images/stage-kindergarten-routine.jpg"
                      alt="DIY workshop desk preview"
                      width={640}
                      height={360}
                      className="w-full h-36 object-cover rounded-2xl border-2 border-[#f5b700] shadow -rotate-1"
                    />
                  </div>
                </div>
                <div>
                  <Link
                    href="/diy"
                    className="bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-extrabold px-5 py-2.5 rounded-full text-sm min-h-[42px] inline-flex items-center shadow-sm"
                  >
                    {copy.ctaDiy}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Trust Pills matching Lesson2Play */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 text-xs font-bold text-[#001f3f]">
            <span className="bg-white border border-[#001f3f] px-3.5 py-1.5 rounded-full">Free access to all</span>
            <span className="bg-white border border-[#001f3f] px-3.5 py-1.5 rounded-full">Web optimized</span>
            <span className="bg-white border border-[#001f3f] px-3.5 py-1.5 rounded-full">Ad-free family workspace</span>
            <span className="bg-[#faf7e8] border border-[#e5dec9] text-[#92400e] px-3.5 py-1.5 rounded-full">
              Session play: {completedGames.length} finished, {localPlayMinutes} mins
            </span>
          </div>
        </div>
      </section>

      {/* Nirmaan 5-Stage Switcher + Hero Visual + Planner Launch */}
      <section className="bg-[#fffff0] py-10 md:py-12 px-4 sm:px-6 border-b border-[#e5dec9]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <img
              src="/images/hero-nirmaan-world.jpg"
              alt="Nirmaan friendly baby elephant mascot wearing a backpack with a gold star badge beside science flasks, microscope, pop-up book, and robot"
              width={1280}
              height={720}
              className="w-full h-auto rounded-2xl border-2 border-[#001f3f] shadow-lg"
            />
          </div>

          <div className="lg:col-span-7 bg-white text-[#001f3f] rounded-2xl p-5 sm:p-6 border border-[#e5dec9] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-extrabold text-[#92400e]">NIRMAAN 5-STAGE FAMILY PLANNER</div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#001f3f]">
                  Pick your child&apos;s educational stage
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {activeChild && (
                  <button
                    type="button"
                    onClick={() => {
                      const match = children.find((c) => c.stage === previewStage);
                      if (match) setActiveChild(match.id);
                    }}
                    className="text-xs font-bold text-[#92400e] underline"
                  >
                    Active: {activeChild.name.split(" ")[0]}
                  </button>
                )}
                <Link
                  href="/dashboard"
                  className="bg-[#001f3f] text-white font-bold px-4 py-2 rounded-xl text-xs"
                >
                  Open Planner &amp; Tracker
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Educational stages">
              {STAGE_DESCRIPTIONS.map((item) => {
                const selected = item.stage === previewStage;
                return (
                  <button
                    key={item.stage}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setPreviewStage(item.stage)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold min-h-[38px] transition-colors ${
                      selected
                        ? "bg-[#001f3f] text-white"
                        : "bg-[#faf7e8] text-[#001f3f] border border-[#e5dec9] hover:bg-amber-100"
                    }`}
                  >
                    {item.stage}
                  </button>
                );
              })}
            </div>

            <div className="bg-[#faf7e8] rounded-xl p-3.5 border border-[#e5dec9] text-xs sm:text-sm text-slate-800">
              <strong className="text-[#92400e] mr-1.5">{activeStageMeta.ages}:</strong>
              {activeStageMeta.summary}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {fallbackGames.map((g) => (
                <Link
                  key={g.slug}
                  href={`/play/${g.slug}`}
                  className="bg-[#fffff0] hover:bg-[#faf7e8] px-3.5 py-2.5 rounded-xl border border-[#e5dec9] text-xs font-bold text-[#001f3f] flex flex-col justify-between gap-0.5 transition-colors"
                >
                  <span className="truncate">{g.title}</span>
                  <span className="text-[#92400e]">{g.subject}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nirmaan 11-Section Flowchart Directory */}
      <section id="sections" className="py-12 md:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-8">
        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#001f3f]">
            All 11 Nirmaan Sections
          </h2>
          <p className="text-sm sm:text-base text-slate-700 max-w-2xl">
            Short, plain headings organized by the 7 categories of the Nirmaan website plan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(groupedSections).map(([category, items]) => (
            <div
              key={category}
              className="bg-white rounded-2xl border border-[#e5dec9] p-5 sm:p-6 space-y-4"
            >
              <h3 className="text-sm font-extrabold text-[#92400e] border-b border-[#e5dec9] pb-2">
                {category}
              </h3>
              <ul className="space-y-3">
                {items.map((sec) => (
                  <li key={sec.id}>
                    <Link
                      href={sec.href}
                      className="block p-3.5 rounded-xl bg-[#fffff0] hover:bg-[#faf7e8] border border-[#e5dec9] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#001f3f] text-base">
                          {sec.id}. {sec.title}
                        </span>
                        <span className="text-xs font-semibold text-[#92400e] shrink-0">
                          {sec.highlight}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 mt-1">{sec.summary}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
