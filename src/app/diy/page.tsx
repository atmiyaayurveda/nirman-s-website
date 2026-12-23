"use client";

import React from "react";
import Link from "next/link";
import { DIY_GUIDES } from "@/data/diyAndServices";
import { ThreeDSceneCanvas } from "@/components/ThreeDSceneCanvas";
import { SubjectArtwork } from "@/components/VisualSceneArt";
import { DiyPopUpTextbook } from "@/components/DiyPopUpTextbook";

export default function DiyWorkshopPage() {
  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 space-y-10">
      {/* Hero with Live Interactive 3D Game Maker's Desk (matching Lesson2Play DIY Workshop) */}
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 space-y-3">
          <div className="text-xs font-bold text-[#f5b700]">SHEET 01 · WORKSHOP · NO-CODE AI GUIDES</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            Make it yourself
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {DIY_GUIDES.length} free guides showing how 3D textbooks, exploded diagrams, 360-degree field trips, phonics games, and simulations are built step by step.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/diy/elearning-gamification-mastery"
              className="bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold px-5 py-3 rounded-xl text-sm min-h-[44px] inline-flex items-center"
            >
              Get the eBook (134 Pages)
            </Link>
            <Link
              href="/newsletter"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-3 rounded-xl text-sm min-h-[44px] inline-flex items-center"
            >
              Get new guides by email
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <ThreeDSceneCanvas
            slug="robot-workshop"
            controlValue="Standard"
            heightClass="h-[260px] sm:h-[300px]"
          />
        </div>
      </div>

      {/* eBook Spotlight */}
      <section className="bg-[#faf7e8] border-2 border-[#f5b700] rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-bold text-[#92400e]">
            eBook · PDF + Interactive · 134 pages · 12 chapters · 5 walkthroughs · 124 prompts
          </div>
          <h2 className="font-display text-2xl font-bold text-[#001f3f]">
            eLearning Gamification Mastery ($9.99 reference holiday price / $29 regular)
          </h2>
          <p className="text-sm text-slate-700">
            Includes complete prompts and walkthroughs for turning flat curricula into playable chapters and sandboxes.
          </p>
        </div>
        <Link
          href="/diy/elearning-gamification-mastery"
          className="bg-[#001f3f] text-white font-bold px-5 py-3 rounded-xl text-sm min-h-[44px] inline-flex items-center shrink-0"
        >
          Open eBook Syllabus
        </Link>
      </section>

      {/* Guides 01 to 10 + Guide 11 Coming Soon */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DIY_GUIDES.map((guide) => (
          <div
            key={guide.id}
            className="bg-white rounded-2xl border border-[#e5dec9] p-6 flex flex-col justify-between gap-4 hover:border-[#001f3f] transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#92400e]">Guide {String(guide.id).padStart(2, "0")} · {guide.focus}</span>
                <span className="text-slate-600">{guide.duration}</span>
              </div>
              {guide.slug === "pop-up-3d-textbook-with-ai" ? (
                <DiyPopUpTextbook heightClass="h-[220px]" />
              ) : (
                <SubjectArtwork
                  subject={
                    guide.id === 4
                      ? "Phonics"
                      : guide.id === 5 || guide.id === 6
                      ? "History"
                      : guide.id === 7
                      ? "Physics"
                      : guide.id === 10
                      ? "Biology"
                      : "Engineering"
                  }
                  label={guide.title}
                />
              )}
              <h2 className="text-lg font-bold text-[#001f3f]">{guide.title}</h2>
              <p className="text-sm text-slate-700">{guide.summary}</p>
            </div>
            <Link
              href={`/diy/${guide.slug}`}
              className="bg-[#001f3f] text-white font-bold px-4 py-2.5 rounded-xl text-xs min-h-[40px] inline-flex items-center self-start"
            >
              Open guide
            </Link>
          </div>
        ))}

        <div className="bg-[#faf7e8] rounded-2xl border border-dashed border-[#001f3f] p-6 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-[#92400e]">Guide 11 · soon</span>
            <h2 className="text-lg font-bold text-[#001f3f]">A lab station in an afternoon</h2>
            <p className="text-sm text-slate-700">Upcoming walkthrough on converting lab observation tables into automated student feedback.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
