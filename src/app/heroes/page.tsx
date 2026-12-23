import Link from "next/link";
import { SubjectArtwork } from "@/components/VisualSceneArt";

const ORIGINAL_HERO_STORIES = [
  {
    name: "Captain Aarohi & the Early Morning Track",
    value: "Discipline & Practice",
    artSubject: "Nature",
    summary: "Original Nirmaan story: waking up 15 minutes early each day builds quiet confidence long before race day.",
    lesson: "Small honest daily practice beats last-minute rushing.",
  },
  {
    name: "Nirmaan Guide & the Broken Bridge",
    value: "Sincerity & Teamwork",
    artSubject: "Engineering",
    summary: "Original Nirmaan cartoon hero story: checking every bolt and helping a teammate carry wood saves the village footbridge.",
    lesson: "True strength is noticing who needs help without waiting to be asked.",
  },
  {
    name: "Coach Meera's Fair Whistle",
    value: "Sportsmanship & Health",
    artSubject: "Physics",
    summary: "Original Nirmaan story: applauding an opponent's good shot teaches respect and keeps play joyful.",
    lesson: "Play hard, stay hydrated, and respect every player on the field.",
  },
];

export default function HeroesSectionPage() {
  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-2">
          <div className="text-xs font-bold text-[#f5b700]">Nirmaan Section 10 | Character &amp; Inspiration</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Heroes &amp; Role Models</h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
            Original Nirmaan hero stories teaching discipline, practice, health, sincerity, and sportsmanship. Real-person stories will only be added with explicit permission.
          </p>
        </div>
        <div className="lg:col-span-5">
          <img
            src="/images/adventure-safari-world.jpg"
            alt="Storybook adventure island illustration"
            width={1280}
            height={720}
            className="w-full h-44 object-cover rounded-xl border-2 border-[#f5b700]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ORIGINAL_HERO_STORIES.map((story) => (
          <article key={story.name} className="bg-white rounded-2xl border border-[#e5dec9] p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <SubjectArtwork subject={story.artSubject} label={story.name} />
              <span className="inline-block text-xs font-bold text-[#92400e] bg-[#faf7e8] px-3 py-1 rounded-md border border-[#e5dec9]">
                Value: {story.value}
              </span>
              <h2 className="font-display text-xl font-bold text-[#001f3f]">{story.name}</h2>
              <p className="text-sm text-slate-700 leading-relaxed">{story.summary}</p>
            </div>
            <div className="bg-[#fffff0] border border-[#e5dec9] p-3.5 rounded-xl text-xs font-semibold text-[#001f3f]">
              Takeaway: {story.lesson}
            </div>
          </article>
        ))}
      </div>

      <div className="bg-[#faf7e8] border border-[#e5dec9] rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm text-[#001f3f]">
          Want historical story adventures too? Explore ancient Alexandria and the Silk Road in Games.
        </div>
        <Link href="/learning-games/history-and-geography" className="bg-[#001f3f] text-white font-bold px-5 py-2.5 rounded-xl text-xs min-h-[40px] inline-flex items-center">
          Open History Adventures
        </Link>
      </div>
    </div>
  );
}
