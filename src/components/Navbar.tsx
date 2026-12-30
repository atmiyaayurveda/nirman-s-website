"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FEATURES } from "@/data/features";
import { usePathname } from "next/navigation";
import { useNirmaan, type LanguageCode } from "@/lib/nirmaanStore";
import { GAMES_CATALOG } from "@/data/gamesCatalog";
import { PLAYBOOKS_CATALOG } from "@/data/playbooksCatalog";
import { BUILDER_TEMPLATES } from "@/data/builderTemplates";

const PRIMARY_NAV = [
  { href: "/playbooks", label: "Playbooks" },
  { href: "/games", label: "Games" },
  { href: "/builder", label: "Builder" },
  { href: "/services", label: "Services" },
  { href: "/diy", label: "DIY" },
  { href: "/dashboard", label: "Planner" },
  { href: "/storybook", label: "Storybook" },
];

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: "EN", label: "English" },
  { code: "ES", label: "Espanol" },
  { code: "PT", label: "Portugues" },
  { code: "DE", label: "Deutsch" },
];

const MORE_NAV = [
  { href: "/cards", label: "Card Section" },
  { href: "/learning", label: "Learning Videos" },
  { href: "/activities", label: "Activities" },
  { href: "/sports", label: "Sports" },
  { href: "/heroes", label: "Heroes & Role Models" },
  { href: "/rewards", label: "Rewards & Badges" },
  { href: "/journaling", label: "Journaling" },
  { href: "/notes", label: "Notes" },
  { href: "/collab", label: "Collab" },
  { href: "/learning-games", label: "Topics & Challenges" },
  ...(FEATURES.partnerProgramme ? [{ href: "/partners", label: "Partners" }] : []),
  { href: "/newsletter", label: "Newsletter" },
];

export function NirmaanCrest({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="40" height="40" rx="10" fill="#F5B700" />
      <path
        d="M20 7L23.2 13.6L30.5 14.6L25.2 19.8L26.5 27L20 23.6L13.5 27L14.8 19.8L9.5 14.6L16.8 13.6L20 7Z"
        fill="#001F3F"
      />
      <circle cx="20" cy="31.5" r="2.2" fill="#001F3F" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage, parentSignedIn, parentName, localPlayMinutes, children, activeChildId } = useNirmaan();
  const [moreOpen, setMoreOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  const activeChild = children.find((c) => c.id === activeChildId) || children[0];

  useEffect(() => {
    setMoreOpen(false);
    setLangOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setLangOpen(false);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-[#001f3f] text-white border-b border-[#0f345e] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 font-bold text-lg tracking-tight text-white hover:text-[#f5b700] transition-colors"
        >
          <NirmaanCrest className="w-8 h-8" />
          <span>Nirmaan</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {PRIMARY_NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors min-h-[44px] inline-flex items-center ${
                  active
                    ? "bg-[#f5b700] text-[#001f3f] font-semibold"
                    : "text-slate-100 hover:bg-white/10"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-100 hover:bg-white/10 transition-colors min-h-[44px] inline-flex items-center gap-1"
            >
              <span>All Sections</span>
              <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-64 bg-white text-[#001f3f] rounded-xl shadow-xl border border-[#e5dec9] py-2 z-50"
              >
                {MORE_NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    className="block px-4 py-2.5 text-sm font-medium hover:bg-[#faf7e8] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls: Language Switcher + Account + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-expanded={langOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg text-xs font-bold min-h-[40px]"
            >
              <span>{language}</span>
            </button>
            {langOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-40 bg-white text-[#001f3f] rounded-xl shadow-xl border border-[#e5dec9] py-1.5 z-50"
              >
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setLanguage(l.code);
                      setLangOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs font-bold flex items-center justify-between hover:bg-[#faf7e8] ${
                      language === l.code ? "text-[#92400e]" : "text-[#001f3f]"
                    }`}
                  >
                    <span>{l.label}</span>
                    <span>{l.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {parentSignedIn ? (
            <Link
              href="/settings"
              className="hidden sm:inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-3.5 py-2 rounded-lg text-sm font-medium min-h-[44px] transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#f5b700]" aria-hidden="true" />
              <span>{parentName.split(" ")[0]}</span>
              {activeChild ? (
                <span className="text-xs text-[#f5b700] font-semibold">
                  ({activeChild.stars} stars)
                </span>
              ) : null}
            </Link>
          ) : (
            <Link
              href="/auth/login"
              className="hidden sm:inline-flex items-center bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] px-4 py-2 rounded-lg text-sm font-bold min-h-[44px] transition-colors"
            >
              Parent Sign In
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold min-h-[44px]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Real Catalog & Local Activity Strip */}
      <div className="bg-[#00142b] text-slate-200 border-t border-white/10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              Catalog: <strong className="text-[#f5b700]">{GAMES_CATALOG.length}</strong> labs & games
            </span>
            <span>
              <strong className="text-[#f5b700]">{PLAYBOOKS_CATALOG.length}</strong> interactive Playbooks
            </span>
            <span>
              <strong className="text-[#f5b700]">{BUILDER_TEMPLATES.length}</strong> game templates
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span>
              Local session play: <strong className="text-white">{localPlayMinutes} mins</strong>
            </span>
            <Link href="/dashboard" className="text-[#f5b700] hover:underline font-medium">
              Stage: {activeChild?.stage || "Primary"}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#001f3f] border-t border-white/15 px-4 py-4 space-y-4 max-h-[80vh] overflow-y-auto"
        >
          <div className="grid grid-cols-2 gap-2">
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-3 rounded-lg bg-white/10 text-white text-sm font-semibold min-h-[44px] flex items-center"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-300 mb-2">Nirmaan Sections & Tools</p>
            <div className="grid grid-cols-2 gap-2">
              {MORE_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2.5 rounded-lg bg-white/5 text-slate-100 text-sm min-h-[44px] flex items-center"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="pt-2 border-t border-white/15 flex gap-2">
            <Link
              href={parentSignedIn ? "/settings" : "/auth/login"}
              className="flex-1 text-center bg-[#f5b700] text-[#001f3f] font-bold py-3 rounded-lg text-sm min-h-[44px]"
            >
              {parentSignedIn ? `Account (${parentName})` : "Parent Sign In"}
            </Link>
            <Link
              href="/auth/signup"
              className="flex-1 text-center bg-white/10 text-white font-semibold py-3 rounded-lg text-sm min-h-[44px]"
            >
              Parent Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
