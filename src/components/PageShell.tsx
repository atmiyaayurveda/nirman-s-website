import { DocumentTitle } from "@/components/DocumentTitle";
import { SampleBadge } from "@/components/SampleBadge";

export function PageShell({
  title,
  eyebrow,
  tagline,
  children,
  sample,
}: {
  title: string;
  eyebrow?: string;
  tagline?: string;
  children: React.ReactNode;
  sample?: boolean;
}) {
  return (
    <div className="wrap py-10 space-y-8">
      <DocumentTitle title={title} />
      <header className="space-y-2">
        {eyebrow && <p className="text-sm font-semibold tracking-wide text-[var(--gold-text)] uppercase">{eyebrow}</p>}
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl sm:text-5xl">{title}</h1>
          {sample && <SampleBadge />}
        </div>
        {tagline && <p className="text-lg text-[var(--brown)] max-w-2xl">{tagline}</p>}
      </header>
      {children}
    </div>
  );
}
