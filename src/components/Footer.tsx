"use client";

import Link from "next/link";
import { FEATURES } from "@/data/features";
import { GAMES_CATALOG } from "@/data/gamesCatalog";
import { useNirmaan, type LanguageCode } from "@/lib/nirmaanStore";
import { NirmaanCrest } from "./Navbar";

const FOOTER_LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: "EN", label: "English" },
  { code: "ES", label: "Espanol" },
  { code: "PT", label: "Portugues" },
  { code: "DE", label: "Deutsch" },
];

export function Footer() {
  const { language, setLanguage } = useNirmaan();

  return (
    <footer className="bg-[#001f3f] text-slate-200 border-t border-[#0f345e] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4 space-y-3">
          <div className="flex items-center gap-2.5">
            <NirmaanCrest className="w-8 h-8" />
            <span className="text-lg font-bold text-white">Nirmaan x Lesson2Play</span>
          </div>
          <p className="text-sm text-slate-200 leading-relaxed max-w-sm">
            Fun, calm, value-based learning from Playgroup to 10th Standard: combining {GAMES_CATALOG.length} active labs &amp; games, 30 interactive Playbooks, the 12-template Game Builder, DIY guides, and the family Planner.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {FOOTER_LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLanguage(l.code)}
                className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors ${
                  language === l.code
                    ? "bg-[#f5b700] text-[#001f3f]"
                    : "bg-white/10 text-slate-200 hover:bg-white/20"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 space-y-2.5">
          <h2 className="text-sm font-bold text-white">Site</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/playbooks" className="hover:text-[#f5b700] transition-colors">Playbooks (30)</Link></li>
            <li><Link href="/games" className="hover:text-[#f5b700] transition-colors">Games &amp; Labs ({GAMES_CATALOG.length})</Link></li>
            <li><Link href="/builder" className="hover:text-[#f5b700] transition-colors">Game Builder</Link></li>
            <li><Link href="/services" className="hover:text-[#f5b700] transition-colors">Services</Link></li>
            <li><Link href="/diy" className="hover:text-[#f5b700] transition-colors">DIY Workshop</Link></li>
            <li><Link href="/newsletter" className="hover:text-[#f5b700] transition-colors">Newsletter</Link></li>
            {FEATURES.partnerProgramme && (
              <li><Link href="/partners" className="hover:text-[#f5b700] transition-colors">Partners: Earn 30%</Link></li>
            )}
            <li><Link href="/settings" className="hover:text-[#f5b700] transition-colors">My account</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-2.5">
          <h2 className="text-sm font-bold text-white">Free games by topic</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <Link href="/learning-games/classroom" className="hover:text-[#f5b700] transition-colors">Free classroom games</Link>
            <Link href="/learning-games/middle-school-science" className="hover:text-[#f5b700] transition-colors">Science games &amp; virtual labs</Link>
            <Link href="/learning-games/stem-and-engineering" className="hover:text-[#f5b700] transition-colors">Engineering games</Link>
            <Link href="/learning-games/physics-and-electricity" className="hover:text-[#f5b700] transition-colors">Physics simulations</Link>
            <Link href="/learning-games/chemistry" className="hover:text-[#f5b700] transition-colors">Virtual chemistry lab</Link>
            <Link href="/learning-games/reading-and-math-ages-4-7" className="hover:text-[#f5b700] transition-colors">Phonics &amp; math games</Link>
            <Link href="/learning-games/homeschool" className="hover:text-[#f5b700] transition-colors">Homeschool science</Link>
            <Link href="/learning-games/science-fair-project-ideas" className="hover:text-[#f5b700] transition-colors">Science fair project ideas</Link>
            <Link href="/learning-games/stem-challenges" className="hover:text-[#f5b700] transition-colors">STEM challenges</Link>
            <Link href="/services#guides" className="hover:text-[#f5b700] transition-colors">Guides for training teams</Link>
          </div>
        </div>

        <div className="md:col-span-2 space-y-2.5">
          <h2 className="text-sm font-bold text-white">Nirmaan &amp; Policies</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/dashboard" className="hover:text-[#f5b700] transition-colors">Planner &amp; Tracker</Link></li>
            <li><Link href="/cards" className="hover:text-[#f5b700] transition-colors">Card Decks</Link></li>
            <li><Link href="/activities" className="hover:text-[#f5b700] transition-colors">6-Group Activities</Link></li>
            <li><Link href="/heroes" className="hover:text-[#f5b700] transition-colors">Heroes &amp; Stories</Link></li>
            <li><Link href="/storybook" className="hover:text-[#f5b700] transition-colors">Pop-Up Picture Book</Link></li>
            <li><Link href="/compare/phet-alternative" className="hover:text-[#f5b700] transition-colors">Compare Simulators</Link></li>
            <li><Link href="/privacy" className="hover:text-[#f5b700] transition-colors">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-[#f5b700] transition-colors">Terms</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-300">
          <p>2026 Nirmaan&apos;s Website. Interactive Playbooks, Virtual Labs, Game Builder &amp; Family Planner.</p>
          <p>Playgroup to 10th Standard. Child-safe &amp; local-first progress storage.</p>
        </div>
      </div>
    </footer>
  );
}
