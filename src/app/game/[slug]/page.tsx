import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BIOLOGY_BENCHES, GAMES_CATALOG, getGameBySlug } from "@/data/gamesCatalog";
import { TOPIC_HUBS } from "@/data/diyAndServices";
import { SubjectArtwork } from "@/components/VisualSceneArt";

export function generateStaticParams() {
  return GAMES_CATALOG.map((g) => ({ slug: g.slug }));
}

export default async function GameDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  const headerImg =
    game.category === "Learning Games"
      ? "/images/adventure-safari-world.jpg"
      : "/images/dest-games-labs.jpg";

  const related = GAMES_CATALOG.filter((g) => g.slug !== game.slug && g.subject === game.subject).slice(0, 3);
  const moreGames = related.length === 3 ? related : GAMES_CATALOG.filter((g) => g.slug !== game.slug).slice(0, 3);

  const isBiologyWorkshop = game.slug === "biology-workshop";

  const bioLearnItems = [
    "Using a microscope and working out magnification",
    "Plant and animal cells, and cell division",
    "Heart, lung, eye and flower structure",
    "DNA extraction, the double helix and DNA fingerprinting",
    "Food tests, enzymes and energy in food",
    "Photosynthesis and how water moves up a plant",
    "Osmosis, diffusion and cell size",
    "Growing bacteria safely, antibiotics and yogurt",
    "Seeds, cuttings and how plants bend toward light",
    "Ecology fieldwork: quadrats, transects and mark and recapture",
  ];

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-10">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#92400e]">
        <Link href="/" className="underline">Home</Link>
        <span>&gt;</span>
        <Link href="/games" className="underline">Games &amp; labs</Link>
        <span>&gt;</span>
        <span>{game.title}</span>
      </div>

      {/* Hero matching Lesson2Play /game/biology-workshop/ */}
      <div className="bg-[#001f3f] text-white rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-2 border-[#f5b700]">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="bg-emerald-700 text-white px-3 py-1 rounded-full">Free</span>
            <span className="bg-[#f5b700] text-[#001f3f] px-3 py-1 rounded-full">{game.ages}</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">{game.subject}</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">{game.category}</span>
            {game.badgeLabel && (
              <span className="bg-emerald-600 text-white px-3 py-1 rounded-full">{game.badgeLabel}</span>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
            {game.title}: Free Virtual {game.subject} {game.category === "Labs & Workshops" ? "Labs" : ""}
          </h1>
          <p className="text-base text-slate-200 max-w-2xl leading-relaxed">{game.summary}</p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href={`/play/${game.slug}`}
              className="bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-extrabold px-6 py-3.5 rounded-full text-sm min-h-[44px] inline-flex items-center shadow"
            >
              Play free &gt;
            </Link>
            <Link
              href="/dashboard"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3.5 rounded-full text-sm min-h-[44px] inline-flex items-center"
            >
              Add to Family Planner
            </Link>
          </div>
          <p className="text-xs text-slate-300">
            Plays directly in the browser on any computer or tablet. Nothing to install. No card required.
          </p>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <img
            src={headerImg}
            alt={`${game.title} laboratory preview`}
            width={1280}
            height={720}
            className="w-full h-44 object-cover rounded-2xl border-2 border-[#f5b700]"
          />
          <SubjectArtwork subject={game.subject} label={`${game.title} subject diagram`} />
        </div>
      </div>

      {/* Biology Workshop 9-Bench Directory (33 labs) OR Structured Highlights */}
      {isBiologyWorkshop ? (
        <section className="bg-white rounded-3xl border-2 border-[#001f3f] p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-extrabold text-[#92400e]">33 HANDS-ON 3D LABS ON 9 BENCHES</div>
            <h2 className="font-display text-2xl font-extrabold text-[#001f3f]">
              Every Bench &amp; Station Inside Biology Workshop
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BIOLOGY_BENCHES.map((bench) => (
              <div key={bench.id} className="bg-[#fffff0] border border-[#e5dec9] rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-extrabold text-sm text-[#001f3f]">{bench.benchName}</h3>
                  <span className="text-[11px] font-bold text-[#92400e]">{bench.labs.length} labs</span>
                </div>
                <p className="text-xs text-slate-600 font-semibold">{bench.focusTool}</p>
                <ul className="space-y-1 text-xs text-slate-800 list-disc pl-4">
                  {bench.labs.map((l) => (
                    <li key={l.id}>{l.title}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Two-Column About & What Students Learn */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-3">
          <h2 className="text-xl font-bold text-[#001f3f]">About {game.title}</h2>
          <p className="text-sm text-slate-700 leading-relaxed">{game.summary}</p>
          <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
            {game.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-4 bg-[#faf7e8] border border-[#e5dec9] p-4 rounded-xl text-sm text-[#001f3f]">
            <strong>Nirmaan Value Lesson:</strong> {game.valueLesson}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-3">
          <h2 className="text-xl font-bold text-[#001f3f]">What students learn</h2>
          <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
            {isBiologyWorkshop
              ? bioLearnItems.map((item) => <li key={item}>{item}</li>)
              : (
                <>
                  {game.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                  {game.sampleExperiments.map((exp) => (
                    <li key={exp}>{exp}</li>
                  ))}
                </>
              )}
          </ul>
        </section>
      </div>

      {/* Classroom / Home / Lesson Ideas / Custom Callout Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/learning-games/classroom" className="bg-white p-5 rounded-2xl border border-[#e5dec9] hover:border-[#001f3f] space-y-1">
          <div className="font-bold text-sm text-[#001f3f]">For the classroom</div>
          <p className="text-xs text-slate-600">Share class links without student account setup.</p>
        </Link>
        <Link href="/learning-games/homeschool" className="bg-white p-5 rounded-2xl border border-[#e5dec9] hover:border-[#001f3f] space-y-1">
          <div className="font-bold text-sm text-[#001f3f]">For home</div>
          <p className="text-xs text-slate-600">Combine with Nirmaan&apos;s multi-child Planner &amp; stars.</p>
        </Link>
        <Link href="/learning-games/stem-challenges" className="bg-white p-5 rounded-2xl border border-[#e5dec9] hover:border-[#001f3f] space-y-1">
          <div className="font-bold text-sm text-[#001f3f]">Lesson ideas</div>
          <p className="text-xs text-slate-600">12 no-prep STEM warmups &amp; 14 science fair ideas.</p>
        </Link>
        <Link href="/builder" className="bg-white p-5 rounded-2xl border border-[#e5dec9] hover:border-[#001f3f] space-y-1">
          <div className="font-bold text-sm text-[#001f3f]">Want your own?</div>
          <p className="text-xs text-slate-600">Use the 12-template Game Builder or commission a build.</p>
        </Link>
      </div>

      {/* Questions about this game */}
      <section className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4">
        <h2 className="font-display text-xl font-bold text-[#001f3f]">Questions about {game.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-[#fffff0] p-4 rounded-xl border border-[#e5dec9] space-y-1">
            <div className="font-bold text-[#001f3f]">What ages is {game.title} designed for?</div>
            <p className="text-slate-700">{game.ages}, mapped to Nirmaan&apos;s {game.stageTag} stage.</p>
          </div>
          <div className="bg-[#fffff0] p-4 rounded-xl border border-[#e5dec9] space-y-1">
            <div className="font-bold text-[#001f3f]">How do students run the lab or dissection without login hurdles?</div>
            <p className="text-slate-700">Click Play free above to launch both the Pop-Up 3D Textbook and full interactive bench tools directly in browser.</p>
          </div>
          <div className="bg-[#fffff0] p-4 rounded-xl border border-[#e5dec9] space-y-1">
            <div className="font-bold text-[#001f3f]">Does {game.title} work on a Chromebook or iPad?</div>
            <p className="text-slate-700">Yes. Responsive layout and WebGL fallbacks ensure smooth use across desktop, Chromebook, and tablets.</p>
          </div>
          <div className="bg-[#fffff0] p-4 rounded-xl border border-[#e5dec9] space-y-1">
            <div className="font-bold text-[#001f3f]">Are voice narration and teacher checks built in?</div>
            <p className="text-slate-700">Yes. Use Voice Guide inside the bench and complete checkpoint questions to record stars.</p>
          </div>
        </div>
      </section>

      {/* More free games and labs */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="font-display text-2xl font-bold text-[#001f3f]">More free games and labs</h2>
          <Link href="/games" className="text-sm font-bold text-[#92400e] underline">
            See all {GAMES_CATALOG.length} games and labs -&gt;
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {moreGames.map((m) => (
            <Link key={m.slug} href={`/game/${m.slug}`} className="bg-white p-5 rounded-2xl border border-[#e5dec9] hover:border-[#001f3f] space-y-2">
              <div className="text-xs font-bold text-[#92400e]">{m.subject} | {m.ages}</div>
              <div className="font-bold text-base text-[#001f3f]">{m.title}</div>
              <p className="text-xs text-slate-700">{m.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Find Learning Games For (9 Topic Links) */}
      <section className="bg-[#faf7e8] border border-[#e5dec9] rounded-2xl p-6 space-y-3">
        <h2 className="font-bold text-base text-[#001f3f]">Find Learning Games For</h2>
        <div className="flex flex-wrap gap-2">
          {TOPIC_HUBS.slice(0, 9).map((t) => (
            <Link
              key={t.slug}
              href={`/learning-games/${t.slug}`}
              className="bg-white border border-[#e5dec9] hover:border-[#001f3f] text-xs font-bold text-[#001f3f] px-3.5 py-2 rounded-lg"
            >
              {t.title}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
