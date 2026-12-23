"use client";

import React from "react";
import Link from "next/link";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function RewardsSectionPage() {
  const { children, activeChildId, completedGames, playbookSteps } = useNirmaan();
  const activeChild = children.find((c) => c.id === activeChildId) || children[0];
  const totalPlaybookSteps = Object.values(playbookSteps).reduce((s, arr) => s + arr.length, 0);

  const level = Math.floor(activeChild.stars / 25) + 1;

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 flex flex-wrap justify-between items-center gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-bold text-[#f5b700]">Nirmaan Section 11 | Effort &amp; Progress</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Rewards &amp; Achievements</h1>
          <p className="text-sm text-slate-200">
            Celebrating steady effort, daily streaks, labs completed, and kind habits for {activeChild.name}.
          </p>
        </div>
        <div className="bg-white/10 border border-white/20 px-5 py-3 rounded-xl">
          <div className="text-xs text-slate-200">Level {level} Explorer</div>
          <div className="text-2xl font-extrabold text-[#f5b700]">{activeChild.stars} Stars</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-[#e5dec9] p-5 space-y-1">
          <div className="text-xs font-bold text-[#92400e]">Daily Streak</div>
          <div className="text-2xl font-extrabold text-[#001f3f]">{activeChild.streakDays} Days</div>
          <p className="text-xs text-slate-600">Updated as planner tasks are approved by parents.</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#e5dec9] p-5 space-y-1">
          <div className="text-xs font-bold text-[#92400e]">Labs &amp; Games Finished</div>
          <div className="text-2xl font-extrabold text-[#001f3f]">{completedGames.length}</div>
          <p className="text-xs text-slate-600">Earned across virtual labs, sandboxes, and Builder games.</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#e5dec9] p-5 space-y-1">
          <div className="text-xs font-bold text-[#92400e]">Playbook Chapter Steps</div>
          <div className="text-2xl font-extrabold text-[#001f3f]">{totalPlaybookSteps}</div>
          <p className="text-xs text-slate-600">Completed across Hook-to-Review chapters.</p>
        </div>
      </div>

      <section className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#001f3f]">Collected Badges</h2>
        <div className="flex flex-wrap gap-3">
          {activeChild.badges.map((b) => (
            <div key={b} className="bg-[#faf7e8] border-2 border-[#f5b700] text-[#001f3f] font-bold text-sm px-4 py-2.5 rounded-xl">
              {b}
            </div>
          ))}
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link href="/games" className="bg-[#001f3f] text-white font-bold px-4 py-2.5 rounded-xl text-xs min-h-[40px] inline-flex items-center">
            Earn More Stars in Games
          </Link>
          <Link href="/dashboard" className="border border-[#001f3f] text-[#001f3f] font-bold px-4 py-2.5 rounded-xl text-xs min-h-[40px] inline-flex items-center">
            Check Planner Tasks
          </Link>
        </div>
      </section>
    </div>
  );
}
