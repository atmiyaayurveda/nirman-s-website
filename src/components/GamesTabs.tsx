"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/games", label: "Games" },
  { href: "/games/quiz", label: "Quiz" },
  { href: "/games/experiments", label: "Experiments" },
  { href: "/games/make-your-own", label: "Make Your Own" },
];

export function GamesTabs() {
  const pathname = usePathname();
  return (
    <div className="flex flex-wrap gap-2">
      {TABS.map((tab) => (
        <Link key={tab.href} href={tab.href} className={`btn ${pathname === tab.href ? "btn-primary" : "btn-secondary"}`}>
          {tab.label}
        </Link>
      ))}
    </div>
  );
}
