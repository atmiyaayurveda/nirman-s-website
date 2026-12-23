import Link from "next/link";
import { notFound } from "next/navigation";
import { TOPIC_HUBS } from "@/data/diyAndServices";
import { getGameBySlug } from "@/data/gamesCatalog";

export function generateStaticParams() {
  return TOPIC_HUBS.map((t) => ({ slug: t.slug }));
}

export default async function TopicHubDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = TOPIC_HUBS.find((t) => t.slug === slug);
  if (!topic) notFound();

  const matchingGames = topic.gameSlugs
    .map((s) => getGameBySlug(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="text-xs font-bold text-[#92400e]">
        <Link href="/learning-games" className="underline">Topics</Link> / {topic.title}
      </div>

      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="text-xs font-bold text-[#f5b700]">{topic.audience}</div>
        <h1 className="font-display text-3xl font-bold">{topic.title}</h1>
        <p className="text-sm sm:text-base text-slate-200 max-w-2xl">{topic.summary}</p>
      </div>

      {topic.extraIdeas && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#001f3f]">Curated Project &amp; Challenge List</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topic.extraIdeas.map((idea) => (
              <div key={idea.title} className="bg-white rounded-xl border border-[#e5dec9] p-4 space-y-1">
                <h3 className="font-bold text-sm text-[#001f3f]">{idea.title}</h3>
                <p className="text-xs text-slate-700 leading-relaxed">{idea.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#001f3f]">Included Interactive Games &amp; Labs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {matchingGames.map((g) => (
            <div key={g.slug} className="bg-white rounded-2xl border border-[#e5dec9] p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-[#92400e]">{g.subject} | {g.ages}</div>
                <h3 className="font-bold text-lg text-[#001f3f]">{g.title}</h3>
                <p className="text-sm text-slate-700">{g.summary}</p>
              </div>
              <Link
                href={`/play/${g.slug}`}
                className="bg-[#001f3f] text-white font-bold text-center py-2.5 px-4 rounded-xl text-sm min-h-[44px] inline-flex items-center justify-center"
              >
                Launch {g.title}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
