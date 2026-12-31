import { PageShell } from "@/components/PageShell";

export function LegalOutline({ title, sections }: { title: string; sections: { heading: string; note: string }[] }) {
  return (
    <PageShell title={title} tagline="Needs lawyer review before launch.">
      <p className="font-semibold">Needs lawyer review before launch. This is an outline, not final legal text.</p>
      {sections.map((section) => (
        <section key={section.heading} className="card p-5 space-y-2">
          <h2 className="text-2xl">{section.heading}</h2>
          <p className="font-semibold text-[var(--rosewood)]">[LAWYER TO DRAFT]</p>
          <p className="text-sm text-[var(--brown)]">{section.note}</p>
        </section>
      ))}
    </PageShell>
  );
}
