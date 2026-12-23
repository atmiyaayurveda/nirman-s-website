import Link from "next/link";
import { TOPIC_HUBS } from "@/data/diyAndServices";

export default function LearningGamesIndexPage() {
  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-2 border-b border-[#e5dec9] pb-5">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#001f3f]">
          Free Learning Games by Topic &amp; Grade
        </h1>
        <p className="text-sm sm:text-base text-slate-700 max-w-2xl">
          Curated collections for homeschool families, classrooms, science fairs, and no-prep STEM warmups.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TOPIC_HUBS.map((topic) => (
          <Link
            key={topic.slug}
            href={`/learning-games/${topic.slug}`}
            className="bg-white rounded-2xl border border-[#e5dec9] p-6 hover:border-[#001f3f] transition-colors flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#92400e]">{topic.audience}</span>
              <h2 className="text-lg font-bold text-[#001f3f]">{topic.title}</h2>
              <p className="text-sm text-slate-700">{topic.summary}</p>
            </div>
            <span className="text-xs font-bold text-[#001f3f] underline">
              Open Collection ({topic.gameSlugs.length} games)
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
