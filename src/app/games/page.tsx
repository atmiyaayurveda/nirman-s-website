"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  COMING_SOON_ITEMS,
  GAMES_CATALOG,
  SUBJECT_FILTERS,
  type GameCatalogItem,
  type SubjectFilter,
} from "@/data/gamesCatalog";
import { TOPIC_HUBS } from "@/data/diyAndServices";
import { useNirmaan } from "@/lib/nirmaanStore";
import { SubjectArtwork } from "@/components/VisualSceneArt";

function ShelfCard({ g, done }: { g: GameCatalogItem; done: boolean }) {
  return (
    <div className="min-w-[285px] max-w-[300px] shrink-0 snap-start bg-white rounded-2xl border-2 border-[#001f3f] p-4 flex flex-col justify-between gap-3.5 shadow-sm hover:shadow-md transition-shadow">
      <div className="space-y-3">
        <div className="relative">
          <SubjectArtwork subject={g.subject} label={`${g.title} illustration`} />
          {g.badgeLabel && (
            <span className="absolute top-2.5 left-2.5 bg-emerald-700 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow">
              {g.badgeLabel}
            </span>
          )}
          {done && (
            <span className="absolute top-2.5 right-2.5 bg-[#f5b700] text-[#001f3f] text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow">
              Done
            </span>
          )}
        </div>
        <h3 className="text-base font-extrabold text-[#001f3f]">{g.title}</h3>
        <p className="text-xs text-slate-700 leading-relaxed line-clamp-3">{g.summary}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-[#e5dec9]">
        <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
          <span className="border border-[#001f3f] text-[#001f3f] px-2 py-0.5 rounded-full">
            {g.ages}
          </span>
          <span className="border border-[#e5dec9] bg-[#faf7e8] text-[#92400e] px-2 py-0.5 rounded-full">
            {g.subject}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <Link
            href={`/game/${g.slug}`}
            className="text-xs font-bold text-[#001f3f] underline px-1.5 py-1"
          >
            Info
          </Link>
          <Link
            href={`/play/${g.slug}`}
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold px-3.5 py-1.5 rounded-full text-xs inline-flex items-center"
          >
            Play &gt;
          </Link>
        </div>
      </div>
    </div>
  );
}

function ComingSoonShelfCard({ title, note }: { title: string; note: string }) {
  return (
    <div className="min-w-[260px] max-w-[280px] shrink-0 snap-start bg-[#0f294a] text-white rounded-2xl border border-dashed border-[#f5b700]/60 p-5 flex flex-col items-center justify-center text-center gap-2">
      <div className="w-10 h-10 rounded-xl bg-[#f5b700] text-[#001f3f] font-black flex items-center justify-center text-sm">
        +
      </div>
      <div className="text-sm font-extrabold text-white">{title}</div>
      <span className="text-[11px] font-bold text-[#f5b700]">Coming Soon</span>
      <p className="text-xs text-slate-300 leading-relaxed">{note}</p>
    </div>
  );
}

function HorizontalShelf({
  id,
  title,
  items,
  completedGames,
  comingSoonForShelf = [],
}: {
  id?: string;
  title: string;
  items: GameCatalogItem[];
  completedGames: string[];
  comingSoonForShelf?: { title: string; note: string }[];
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  if (items.length === 0 && comingSoonForShelf.length === 0) return null;

  const scrollShelf = (dir: -1 | 1) => {
    rowRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <div id={id} className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg sm:text-xl font-extrabold text-white">
          {title} ({items.length})
        </h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`Scroll ${title} left`}
            onClick={() => scrollShelf(-1)}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold flex items-center justify-center text-sm"
          >
            &lt;
          </button>
          <button
            type="button"
            aria-label={`Scroll ${title} right`}
            onClick={() => scrollShelf(1)}
            className="w-9 h-9 rounded-full bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-extrabold flex items-center justify-center text-sm"
          >
            &gt;
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth"
      >
        {items.map((g) => (
          <ShelfCard key={g.slug} g={g} done={completedGames.includes(g.slug)} />
        ))}
        {comingSoonForShelf.map((cs) => (
          <ComingSoonShelfCard key={cs.title} title={cs.title} note={cs.note} />
        ))}
      </div>
    </div>
  );
}

export default function GamesHubPage() {
  const { completedGames } = useNirmaan();
  const [subject, setSubject] = useState<SubjectFilter>("All");
  const [query, setQuery] = useState("");

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GAMES_CATALOG.filter((g) => {
      const matchSubj = subject === "All" || g.subject === subject;
      const matchQ =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.subject.toLowerCase().includes(q);
      return matchSubj && matchQ;
    });
  }, [subject, query]);

  const labsList = filteredGames.filter((g) => g.category === "Labs & Workshops");
  const physicsSandboxes = filteredGames.filter((g) => g.subGroup === "Physics Sandbox Library");
  const bioSandboxes = filteredGames.filter((g) => g.subGroup === "Biology Sandbox Series");
  const mathSandboxes = filteredGames.filter((g) => g.subGroup === "Math Sandbox Series");
  const moreSandboxes = filteredGames.filter((g) => g.subGroup === "More Sandboxes");
  const safariGames = filteredGames.filter((g) => g.subGroup === "Pip's Safari Series");
  const historyGames = filteredGames.filter((g) => g.subGroup === "History Adventures");
  const firstSkillsGames = filteredGames.filter((g) => g.subGroup === "First Skills");

  const getCs = (sub: string) =>
    subject === "All" && !query ? COMING_SOON_ITEMS.filter((c) => c.subGroup === sub) : [];

  return (
    <div className="bg-[#001f3f] text-white min-h-screen">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 space-y-12">
        {/* Hero Header + Subject Filters (matching Lesson2Play /games dark blueprint theme) */}
        <section className="space-y-6 border-b border-white/15 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-block bg-white/15 border border-[#f5b700] text-[#f5b700] text-xs font-extrabold px-3 py-1 rounded-full">
                Free · {GAMES_CATALOG.length} active labs &amp; games · New additions every week
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
                All games <span className="text-[#f5b700]">&amp; labs</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                3D Pop-Up Textbook workshops, 9-bench Biology labs, open Physics/Math/Biology sandboxes, and playful adventures from Playgroup to 10th Standard.
              </p>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/images/dest-games-labs.jpg"
                alt="3D STEM lab bench with wooden truss bridge, circuit bulb, glass prism, and chemistry flask"
                width={1280}
                height={720}
                className="w-full h-44 object-cover rounded-2xl border-2 border-[#f5b700]"
              />
            </div>
          </div>

          {/* Filter Pills + Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by subject">
              {SUBJECT_FILTERS.map((s) => {
                const active = subject === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSubject(s)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold min-h-[38px] transition-colors ${
                      active
                        ? "bg-[#f5b700] text-[#001f3f]"
                        : "bg-white/10 text-slate-100 border border-white/20 hover:bg-white/20"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>

            <div className="w-full md:w-72">
              <label htmlFor="games-search" className="sr-only">
                Search games and labs
              </label>
              <input
                id="games-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search labs, sandboxes, subjects..."
                className="w-full px-4 py-2.5 rounded-xl border border-white/25 bg-white text-sm text-[#001f3f]"
              />
            </div>
          </div>

          {/* 3 Game Type Jump Cards matching Lesson2Play */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <a
              href="#labs"
              className="bg-white/10 hover:bg-white/15 border border-white/20 rounded-2xl p-4 transition-colors"
            >
              <div className="text-xs font-extrabold text-[#f5b700]">Step By Step · 7 games</div>
              <div className="font-bold text-base text-white mt-0.5">Labs &amp; Workshops</div>
            </a>
            <a
              href="#sandboxes"
              className="bg-white/10 hover:bg-white/15 border border-white/20 rounded-2xl p-4 transition-colors"
            >
              <div className="text-xs font-extrabold text-[#f5b700]">Free To Explore · 13 games</div>
              <div className="font-bold text-base text-white mt-0.5">Sandboxes</div>
            </a>
            <a
              href="#learning-games"
              className="bg-white/10 hover:bg-white/15 border border-white/20 rounded-2xl p-4 transition-colors"
            >
              <div className="text-xs font-extrabold text-[#f5b700]">Play And Learn · 8 games</div>
              <div className="font-bold text-base text-white mt-0.5">Learning Games</div>
            </a>
          </div>
        </section>

        {/* SECTION 1: Labs & Workshops (7) */}
        <section id="labs" className="space-y-4">
          <div className="border-b border-white/15 pb-2">
            <span className="text-xs font-extrabold text-[#f5b700]">STEP BY STEP</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Labs &amp; Workshops
            </h2>
          </div>
          <HorizontalShelf
            title="All Labs & Workshops"
            items={labsList}
            completedGames={completedGames}
          />
        </section>

        {/* SECTION 2: Sandboxes (13) */}
        <section id="sandboxes" className="space-y-8">
          <div className="border-b border-white/15 pb-2">
            <span className="text-xs font-extrabold text-[#f5b700]">FREE TO EXPLORE</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Sandboxes</h2>
          </div>

          <HorizontalShelf
            title="Physics Sandbox Library"
            items={physicsSandboxes}
            completedGames={completedGames}
          />
          <HorizontalShelf
            title="Biology Sandbox Series"
            items={bioSandboxes}
            completedGames={completedGames}
            comingSoonForShelf={getCs("Biology Sandbox Series")}
          />
          <HorizontalShelf
            title="Math Sandbox Series"
            items={mathSandboxes}
            completedGames={completedGames}
            comingSoonForShelf={getCs("Math Sandbox Series")}
          />
          <HorizontalShelf
            title="More Sandboxes"
            items={moreSandboxes}
            completedGames={completedGames}
          />
        </section>

        {/* SECTION 3: Learning Games (8) */}
        <section id="learning-games" className="space-y-8">
          <div className="border-b border-white/15 pb-2">
            <span className="text-xs font-extrabold text-[#f5b700]">PLAY AND LEARN</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Learning Games
            </h2>
          </div>

          <HorizontalShelf
            title="Pip's Safari Series"
            items={safariGames}
            completedGames={completedGames}
            comingSoonForShelf={getCs("Pip's Safari Series")}
          />
          <HorizontalShelf
            title="History Adventures"
            items={historyGames}
            completedGames={completedGames}
            comingSoonForShelf={getCs("History Adventures")}
          />
          <HorizontalShelf
            title="First Skills"
            items={firstSkillsGames}
            completedGames={completedGames}
          />
        </section>

        {/* Action Strip + Teacher Ideas + About Each Game Index + Topic Hubs */}
        <section className="bg-[#fffff0] text-[#001f3f] rounded-3xl p-6 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-[#e5dec9] p-5 space-y-2">
              <div className="text-xs font-extrabold text-[#92400e]">NEWSLETTER</div>
              <h3 className="font-bold text-base">New game every week</h3>
              <Link href="/newsletter" className="text-xs font-bold text-[#001f3f] underline">
                Join the newsletter -&gt;
              </Link>
            </div>
            <div className="bg-white rounded-2xl border border-[#e5dec9] p-5 space-y-2">
              <div className="text-xs font-extrabold text-[#92400e]">CUSTOM QUIZ OR GAME</div>
              <h3 className="font-bold text-base">Want a game for your lesson?</h3>
              <Link href="/builder" className="text-xs font-bold text-[#001f3f] underline">
                Build one free -&gt;
              </Link>
            </div>
            <div className="bg-white rounded-2xl border border-[#e5dec9] p-5 space-y-2">
              <div className="text-xs font-extrabold text-[#92400e]">PUBLISHERS &amp; TEAMS</div>
              <h3 className="font-bold text-base">Organization?</h3>
              <Link href="/services" className="text-xs font-bold text-[#001f3f] underline">
                Custom games &amp; simulations -&gt;
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/learning-games/science-fair-project-ideas"
              className="bg-[#faf7e8] border border-[#e5dec9] hover:border-[#001f3f] rounded-2xl p-5 flex items-center justify-between gap-3"
            >
              <div>
                <div className="text-xs font-extrabold text-[#92400e]">TEACHER IDEA</div>
                <div className="font-bold text-base text-[#001f3f]">14 science fair project ideas you can test for free</div>
              </div>
              <span className="font-bold text-sm">-&gt;</span>
            </Link>
            <Link
              href="/learning-games/stem-challenges"
              className="bg-[#faf7e8] border border-[#e5dec9] hover:border-[#001f3f] rounded-2xl p-5 flex items-center justify-between gap-3"
            >
              <div>
                <div className="text-xs font-extrabold text-[#92400e]">TEACHER IDEA</div>
                <div className="font-bold text-base text-[#001f3f]">12 no-prep STEM challenges for class and STEM club</div>
              </div>
              <span className="font-bold text-sm">-&gt;</span>
            </Link>
          </div>

          {/* Complete About Each Game Sub-Links */}
          <div className="space-y-3 border-t border-[#e5dec9] pt-6">
            <h2 className="font-bold text-base text-[#001f3f]">
              About each game ({GAMES_CATALOG.length} active)
            </h2>
            <div className="flex flex-wrap gap-2">
              {GAMES_CATALOG.map((g) => (
                <Link
                  key={g.slug}
                  href={`/game/${g.slug}`}
                  className="bg-white border border-[#e5dec9] hover:border-[#001f3f] px-3 py-1.5 rounded-full text-xs font-semibold text-[#001f3f]"
                >
                  {g.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Find Learning Games For (9 Topic Links) */}
          <div className="space-y-3 border-t border-[#e5dec9] pt-6">
            <h2 className="font-bold text-base text-[#001f3f]">Find Learning Games For</h2>
            <div className="flex flex-wrap gap-2">
              {TOPIC_HUBS.slice(0, 9).map((t) => (
                <Link
                  key={t.slug}
                  href={`/learning-games/${t.slug}`}
                  className="bg-[#001f3f] hover:bg-[#0a2a4d] text-white px-3.5 py-2 rounded-full text-xs font-bold"
                >
                  {t.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
