"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ACTIVITY_GROUPS } from "@/data/nirmaanSections";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function ActivitiesSectionPage() {
  const { activeChildId, addTask, recordGameCompletion } = useNirmaan();
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [banner, setBanner] = useState("");

  const handleMarkDone = (act: { id: string; title: string; stars: number }) => {
    if (!completedIds.includes(act.id)) {
      setCompletedIds((prev) => [...prev, act.id]);
      recordGameCompletion(act.id, act.stars);
      addTask({
        childId: activeChildId,
        title: `Activity Completed: ${act.title}`,
        timeSlot: "Daytime",
        time: "Completed",
        category: "Creativity",
        stars: act.stars,
      });
      setBanner(`Marked "${act.title}" done, added to your Planner, and awarded ${act.stars} stars.`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-bold text-[#f5b700]">Nirmaan Section 8 | 6 Activity Groups</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Activities</h1>
          <p className="text-sm sm:text-base text-slate-200">
            Hands-on offline &amp; home activities across six groups. Parents can mark any finished activity done directly into the Planner.
          </p>
        </div>
        <Link href="/dashboard" className="bg-[#f5b700] text-[#001f3f] font-bold px-5 py-3 rounded-xl text-sm min-h-[44px] inline-flex items-center">
          View in Planner
        </Link>
      </div>

      {banner && (
        <div role="status" className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-xl text-sm font-semibold">
          {banner}
        </div>
      )}

      <div className="space-y-8">
        {ACTIVITY_GROUPS.map((grp) => (
          <section key={grp.group} className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#001f3f] border-b border-[#e5dec9] pb-2">
              {grp.group}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {grp.items.map((item) => {
                const done = completedIds.includes(item.id);
                return (
                  <div key={item.id} className="bg-white rounded-2xl border border-[#e5dec9] p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold text-[#92400e]">
                        <span>Level: {item.level} | {item.duration}</span>
                        <span>+{item.stars} stars</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#001f3f]">{item.title}</h3>
                      <p className="text-sm text-slate-700">{item.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleMarkDone(item)}
                      disabled={done}
                      className={`py-2.5 px-4 rounded-xl text-xs font-bold min-h-[42px] ${
                        done ? "bg-emerald-700 text-white" : "bg-[#001f3f] text-white hover:bg-[#0a2a4d]"
                      }`}
                    >
                      {done ? "Marked Done in Planner" : "Mark Done in Planner"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
