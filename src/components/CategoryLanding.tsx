import Link from "next/link";
import { CATEGORIES, type CategoryId } from "@/data/sections";
import { PageShell } from "@/components/PageShell";

export function CategoryLanding({ id }: { id: CategoryId }) {
  const cat = CATEGORIES.find((c) => c.id === id)!;
  return (
    <PageShell title={cat.menuLabel} eyebrow={`Category ${cat.roman}`} tagline={cat.tagline}>
      <div className="grid md:grid-cols-2 gap-4">
        {cat.sections.map((section) => (
          <Link key={section.id} href={section.href} className="card p-6">
            <p className="text-sm text-[var(--gold-text)]">Section {section.id}</p>
            <h2 className="text-2xl mt-1">{section.name}</h2>
            <p className="mt-2 text-[var(--brown)]">{section.summary}</p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
