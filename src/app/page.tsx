"use client";

import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, STAGES } from "@/data/sections";
import { GAMES, QUIZZES, EXPERIMENTS, ACTIVITIES, MAKE_AND_DO, STORIES, VALUE_LESSONS, HERO_STORIES, CARD_SETS, VIDEOS, FAMILY_TIME } from "@/data/content";
import { DocumentTitle } from "@/components/DocumentTitle";
import { useNirmaan } from "@/lib/nirmaanStore";
import { greetingForHour } from "@/lib/progress";
import { useState } from "react";
import type { StageKey } from "@/data/sections";

export default function HomePage() {
  const { parentSignedIn, parent, activeChild } = useNirmaan();
  const [stage, setStage] = useState<StageKey>("Primary");
  const hour = new Date().getHours();
  const name = parentSignedIn ? parent?.name.split(" ")[0] || activeChild?.firstName : null;

  return (
    <div>
      <DocumentTitle title="Home" />
      <section className="wrap py-12 grid lg:grid-cols-[1fr_420px] gap-10 items-center">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] uppercase text-[var(--gold-text)]">Playgroup to 10th standard · For children and parents</p>
          {name && <p className="mt-3 text-lg">{greetingForHour(hour)}, {name}.</p>}
          <h1 className="mt-4 text-5xl sm:text-6xl leading-tight">Where growing up becomes an art.</h1>
          <p className="mt-4 text-lg text-[var(--brown)] max-w-xl">
            A calm place where every step teaches a value: health, sincerity, manners, creativity and personal growth.
          </p>
          <p className="mt-2 text-sm text-[var(--brown)]">Home page tagline is a placeholder for the owner to confirm.</p>
          <div className="mt-8 grid sm:grid-cols-2 gap-4 max-w-2xl">
            <Link href="/dashboard" className="rounded-[20px] bg-[var(--maroon)] text-[var(--ivory)] p-6 min-h-[150px] relative">
              <span className="absolute inset-2 border border-[var(--gold-light)]/40 rounded-[14px] pointer-events-none" />
              <small className="tracking-[0.2em] text-[var(--gold-light)] uppercase text-xs">For parents</small>
              <h2 className="text-3xl text-[var(--ivory)] mt-2">Parent Account</h2>
              <p className="mt-2 text-sm text-[#eddcc6]">Plan, track and guide your child&apos;s day, week and month.</p>
            </Link>
            <Link href="/kids" className="rounded-[20px] bg-[var(--cotton)] border border-[var(--line)] p-6 min-h-[150px]">
              <small className="tracking-[0.2em] text-[var(--gold-text)] uppercase text-xs">For children</small>
              <h2 className="text-3xl mt-2">Kids&apos; Home</h2>
              <p className="mt-2 text-sm text-[var(--brown)]">Stories, cards, games and activities made for your age.</p>
            </Link>
          </div>
          <div className="mt-8">
            <p className="text-sm text-[var(--brown)]">Choose your child&apos;s stage</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {STAGES.map((item) => (
                <button
                  key={item.stage}
                  type="button"
                  onClick={() => setStage(item.stage)}
                  className={`min-h-11 px-4 rounded-full border ${stage === item.stage ? "bg-[var(--sandalwood)] border-[var(--gold)]" : "bg-[var(--cotton)] border-[var(--sand)]"}`}
                >
                  {item.stage}
                </button>
              ))}
            </div>
            <p className="mt-2 text-sm text-[var(--brown)]">{STAGES.find((s) => s.stage === stage)?.summary}</p>
          </div>
        </div>
        <figure className="arch border-[5px] border-[var(--maroon)] bg-[var(--sandalwood)]">
          <Image
            src="/images/mascot/elephant-diya-hero-placeholder.jpg"
            alt="Concept placeholder of the chosen mascot: a baby elephant with a maroon backpack and brass star, holding a brass diya. Final art still to be drawn."
            width={840}
            height={840}
            priority
            className="w-full h-auto"
          />
          <figcaption className="text-center text-sm text-[var(--brown)] py-2">Concept placeholder. Designer redraw required.</figcaption>
        </figure>
      </section>

      <section className="wrap py-8" aria-labelledby="proof-heading">
        <h2 id="proof-heading" className="sr-only">Real numbers from our content</h2>
        <div className="flex flex-wrap gap-3 items-center">
          <span className="px-4 py-2 rounded-full bg-[var(--cotton)] border border-[var(--line)] text-sm font-semibold text-[var(--maroon)]">Playgroup to 10th Standard</span>
          <span className="px-4 py-2 rounded-full bg-[var(--cotton)] border border-[var(--line)] text-sm font-semibold text-[var(--maroon)]">{GAMES.length + QUIZZES.length + EXPERIMENTS.length} games and labs</span>
          <span className="px-4 py-2 rounded-full bg-[var(--cotton)] border border-[var(--line)] text-sm font-semibold text-[var(--maroon)]">{ACTIVITIES.length + MAKE_AND_DO.length} interactive Playbooks</span>
          <span className="px-4 py-2 rounded-full bg-[var(--cotton)] border border-[var(--line)] text-sm font-semibold text-[var(--maroon)]">{STORIES.length + VALUE_LESSONS.length + HERO_STORIES.length} stories and lessons</span>
          <span className="px-4 py-2 rounded-full bg-[var(--cotton)] border border-[var(--line)] text-sm font-semibold text-[var(--maroon)]">{CARD_SETS.length} card sets</span>
          <span className="px-4 py-2 rounded-full bg-[var(--cotton)] border border-[var(--line)] text-sm font-semibold text-[var(--maroon)]">{VIDEOS.length} videos</span>
          <span className="px-4 py-2 rounded-full bg-[var(--cotton)] border border-[var(--line)] text-sm font-semibold text-[var(--maroon)]">{FAMILY_TIME.length} family activities</span>
        </div>
      </section>

      <section className="wrap pb-16">
        <div className="flex items-end justify-between border-b border-[var(--line)] pb-2 mb-4">
          <h2 className="text-3xl">Explore by category</h2>
          <p className="text-sm text-[var(--brown)]">16 sections in 8 categories</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} href={cat.href} className="card p-4 min-h-[132px]">
              <div className="text-xs tracking-widest text-[var(--gold-text)]">{cat.roman}</div>
              <h3 className="text-xl mt-2">{cat.menuLabel}</h3>
              <p className="text-sm text-[var(--brown)] mt-1">{cat.sections.map((s) => s.name).join(" · ")}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
