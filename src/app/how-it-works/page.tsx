import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { ALL_SECTIONS } from "@/data/sections";

export default function HowItWorksPage() {
  return (
    <PageShell title="How It Works" tagline="See how a week of learning and values fits together.">
      <p>This page is for parents. It explains how the 16 sections fit into a child&apos;s week.</p>
      <ol className="card p-5 list-decimal pl-8 space-y-2">
        <li>A parent opens Parent Account and the Planner & Tracker.</li>
        <li>The child reads a story or a Value Lesson.</li>
        <li>The family tries Family Time or an activity.</li>
        <li>The Weekly Challenge links a story, a card and an activity.</li>
        <li>Rewards show effort. The diya flame shows today&apos;s progress.</li>
      </ol>
      <div className="grid md:grid-cols-2 gap-3">
        {ALL_SECTIONS.map((section) => (
          <Link key={section.id} href={section.href} className="card p-4">{section.id}. {section.name}</Link>
        ))}
      </div>
    </PageShell>
  );
}
