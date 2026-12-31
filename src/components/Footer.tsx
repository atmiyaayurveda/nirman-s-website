import Link from "next/link";
import { siteConfig } from "@/config/site";
import { CATEGORIES } from "@/data/sections";
import { FEATURES } from "@/data/features";

export function Footer() {
  return (
    <footer className="bg-[var(--maroon)] text-[var(--ivory)] mt-auto no-print">
      <div className="wrap py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        <div>
          <h2 className="font-display text-xl text-[var(--gold-light)]">Sections</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <Link href={cat.href}>{cat.menuLabel}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xl text-[var(--gold-light)]">Parents</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/dashboard">Parent Account</Link></li>
            <li><Link href="/how-it-works">How It Works</Link></li>
            <li><Link href="/family-time">Family Time</Link></li>
            <li><Link href="/settings">Settings</Link></li>
          </ul>
          {FEATURES.partnerProgramme && (
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/partners" className="hover:underline">Partners: Earn 30%</Link></li>
            </ul>
          )}
        </div>
        <div>
          <h2 className="font-display text-xl text-[var(--gold-light)]">Privacy & Safety</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/privacy-safety">Privacy & Safety</Link></li>
            <li><Link href="/terms">Terms</Link></li>
            <li><Link href="/refund-policy">Refund Policy</Link></li>
            <li><Link href="/shipping-policy">Shipping Policy</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xl text-[var(--gold-light)]">Help</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/how-it-works">How It Works</Link></li>
            <li><Link href="/kids">Kids&apos; Home</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xl text-[var(--gold-light)]">Contact</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--maroon-raised)]">
        <div className="wrap py-4 text-sm text-[var(--gold-light)]">
          {siteConfig.siteName}. Working title. English only.
        </div>
      </div>
    </footer>
  );
}
