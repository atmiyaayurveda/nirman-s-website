import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { HERO_STORIES } from "@/data/content";

export default function HeroesPage() {
  return (
    <PageShell title="Heroes & Role Models" eyebrow="Section 14" sample tagline="Original stories of discipline, practice, health, sincerity and sportsmanship.">
      <div className="card p-5">
        <h2 className="text-2xl">Cartoon hero</h2>
        <p>Placeholder. The site&apos;s own cartoon hero design is Open. No real person&apos;s name or likeness is used.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {HERO_STORIES.map((story) => (
          <article key={story.slug} className="card p-5">
            <p className="text-sm text-[var(--gold-text)]">{story.value}</p>
            <h2 className="text-2xl">{story.title}</h2>
            <p className="mt-2 text-sm leading-relaxed">{story.body}</p>
          </article>
        ))}
      </div>
      <p><Link href="/stories" className="underline">Stories</Link> is a separate section of picture stories.</p>
    </PageShell>
  );
}
