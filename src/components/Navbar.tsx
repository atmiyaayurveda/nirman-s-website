"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { CATEGORIES, PUBLIC_NAV } from "@/data/sections";
import { FEATURES } from "@/data/features";
import { useNirmaan } from "@/lib/nirmaanStore";

export function BrandMark() {
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--gold-light)] text-[var(--gold-light)] font-display text-xl" aria-hidden="true">
      N
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { parentSignedIn, parent, soundOn, setSoundOn, signOutParent } = useNirmaan();
  const [sectionsOpen, setSectionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-[var(--maroon)] text-[var(--ivory)] border-b-2 border-[var(--gold)] no-print">
      <div className="wrap flex items-center gap-4 min-h-[76px]">
        <Link href="/" className="flex items-center gap-3 min-h-11 min-w-0">
          <BrandMark />
          <span className="font-display text-base sm:text-2xl text-[var(--ivory)] whitespace-nowrap">{siteConfig.siteName}</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-6 ml-8 text-[15px]" aria-label="Main">
          {PUBLIC_NAV.map((item) => (
            <Link key={item.href} href={item.href} className={`min-h-11 inline-flex items-center ${pathname === item.href ? "text-[var(--gold-light)]" : "text-[var(--ivory)]"}`}>
              {item.label}
            </Link>
          ))}
          <button type="button" className="min-h-11" aria-expanded={sectionsOpen} onClick={() => setSectionsOpen((v) => !v)}>
            All Sections
          </button>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            className="min-h-11 min-w-11 px-3 rounded-full border border-[var(--gold-light)] whitespace-nowrap"
            aria-pressed={soundOn}
            onClick={() => setSoundOn(!soundOn)}
          >
            <span className="hidden sm:inline">{soundOn ? "Sound on" : "Sound off"}</span>
            <span className="sm:hidden">{soundOn ? "On" : "Off"}</span>
          </button>
          {parentSignedIn ? (
            <>
              <Link href="/dashboard" className="hidden sm:inline-flex btn btn-gold">
                {parent?.name.split(" ")[0] || "Account"}
              </Link>
              <button type="button" className="hidden sm:inline-flex btn btn-secondary text-[var(--ivory)] border-[var(--gold-light)]" onClick={signOutParent}>
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="hidden sm:inline-flex btn border border-[var(--gold-light)] text-[var(--ivory)] whitespace-nowrap">
                Log in
              </Link>
              <Link href="/auth/signup" className="hidden sm:inline-flex btn btn-gold whitespace-nowrap">
                Sign up
              </Link>
            </>
          )}
          <button type="button" className="lg:hidden min-h-11 px-3 border border-[var(--gold-light)] rounded-full" onClick={() => setMobileOpen((v) => !v)} aria-expanded={mobileOpen}>
            Menu
          </button>
        </div>
      </div>

      {sectionsOpen && (
        <div className="hidden lg:block bg-[var(--cotton)] text-[var(--ink)] border-t border-[var(--sand)]">
          <div className="wrap py-6 grid grid-cols-4 gap-6">
            {CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <Link href={cat.href} className="font-semibold text-[var(--maroon)]">
                  {cat.menuLabel}
                </Link>
                <ul className="mt-2 space-y-1 text-sm">
                  {cat.sections.map((section) => (
                    <li key={section.id}>
                      <Link href={section.href} className="hover:underline">
                        {section.id}. {section.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {FEATURES.partnerProgramme && (
              <div>
                <Link href="/partners" className="font-semibold text-[var(--maroon)]">
                  Partners
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="lg:hidden bg-[var(--cotton)] text-[var(--ink)] px-5 py-4 space-y-4">
          {PUBLIC_NAV.map((item) => (
            <Link key={item.href} href={item.href} className="block min-h-11" onClick={() => setMobileOpen(false)}>
              {item.label}
            </Link>
          ))}
          {CATEGORIES.map((cat) => (
            <details key={cat.id} className="border-t border-[var(--sand)] pt-2">
              <summary className="min-h-11 font-semibold text-[var(--maroon)]">{cat.menuLabel}</summary>
              <ul className="pl-3 pb-2 space-y-2">
                {cat.sections.map((section) => (
                  <li key={section.id}>
                    <Link href={section.href} onClick={() => setMobileOpen(false)}>
                      {section.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          {!parentSignedIn && (
            <div className="flex gap-2">
              <Link href="/auth/login" className="btn btn-secondary">
                Log in
              </Link>
              <Link href="/auth/signup" className="btn btn-primary">
                Sign up
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
