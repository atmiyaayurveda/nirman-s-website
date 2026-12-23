"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useNirmaan, type PlannerTask, type StageKey } from "@/lib/nirmaanStore";
import { STAGE_DESCRIPTIONS } from "@/data/nirmaanSections";
import { GAMES_CATALOG } from "@/data/gamesCatalog";
import { PLAYBOOKS_CATALOG } from "@/data/playbooksCatalog";

const SUBSECTIONS = [
  { id: "today", label: "Today" },
  { id: "week", label: "Week" },
  { id: "month", label: "Month" },
  { id: "checklists", label: "Checklists" },
  { id: "homework", label: "Homework" },
  { id: "reminders", label: "Reminders" },
  { id: "goals", label: "Goals" },
  { id: "tasks", label: "Tasks" },
  { id: "guide", label: "Guide" },
  { id: "updates", label: "Latest Updates" },
  { id: "rewards", label: "Progress & Rewards" },
] as const;

export default function DashboardPage() {
  const {
    parentName,
    children,
    activeChildId,
    setActiveChild,
    addChild,
    tasks,
    toggleTaskDone,
    approveTask,
    addTask,
    deleteTask,
    completedGames,
    speakText,
  } = useNirmaan();

  const [activeTab, setActiveTab] = useState<(typeof SUBSECTIONS)[number]["id"]>("today");
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskSlot, setNewTaskSlot] = useState<PlannerTask["timeSlot"]>("Daytime");
  const [newTaskCat, setNewTaskCat] = useState<PlannerTask["category"]>("Learning");
  const [showAddChild, setShowAddChild] = useState(false);
  const [childName, setChildName] = useState("");
  const [childStage, setChildStage] = useState<StageKey>("Playgroup");
  const [childAge, setChildAge] = useState("3");

  const activeChild = children.find((c) => c.id === activeChildId) || children[0];
  const stageMeta = STAGE_DESCRIPTIONS.find((s) => s.stage === activeChild.stage) || STAGE_DESCRIPTIONS[3];
  const childTasks = tasks.filter((t) => t.childId === activeChild.id);
  const pendingApprovals = childTasks.filter((t) => t.done && !t.approved);
  const stageGames = GAMES_CATALOG.filter((g) => g.stageTag === activeChild.stage);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask({
      childId: activeChild.id,
      title: newTaskTitle.trim(),
      timeSlot: newTaskSlot,
      time: newTaskSlot === "Morning" ? "08:00 AM" : newTaskSlot === "Daytime" ? "04:30 PM" : "07:30 PM",
      category: newTaskCat,
      stars: 10,
      dueDate: newTaskCat === "Homework" ? "This Week" : undefined,
    });
    setNewTaskTitle("");
  };

  const handleAddChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!childName.trim()) return;
    const ageNum = Math.max(2, Math.min(16, Number(childAge) || 5));
    addChild(childName, childStage, `${childStage} (Age ${ageNum})`, ageNum);
    setChildName("");
    setShowAddChild(false);
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 flex flex-col lg:flex-row gap-8 flex-1">
      {/* Sidebar: Multi-child switcher & quick links */}
      <aside className="w-full lg:w-72 space-y-5 shrink-0">
        <div className="bg-white p-5 rounded-2xl border border-[#e5dec9] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-extrabold text-[#92400e]">Parent: {parentName}</h2>
            <Link href="/settings" className="text-xs font-bold text-[#001f3f] underline">
              Settings
            </Link>
          </div>

          <div className="space-y-2">
            {children.map((child) => {
              const selected = child.id === activeChild.id;
              return (
                <button
                  key={child.id}
                  type="button"
                  onClick={() => setActiveChild(child.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-colors min-h-[56px] ${
                    selected
                      ? "bg-[#001f3f] text-white font-bold"
                      : "bg-[#fffff0] text-[#001f3f] border border-[#e5dec9] hover:bg-[#faf7e8]"
                  }`}
                >
                  <div className="text-sm">{child.name}</div>
                  <div className={`text-xs ${selected ? "text-[#f5b700]" : "text-slate-600"}`}>
                    {child.stage} ({child.gradeLabel}) | {child.stars} stars
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowAddChild((v) => !v)}
            className="w-full border-2 border-dashed border-[#001f3f] text-[#001f3f] text-xs font-bold py-2.5 rounded-xl min-h-[42px]"
          >
            {showAddChild ? "Cancel" : "+ Add Child Profile"}
          </button>

          {showAddChild && (
            <form onSubmit={handleAddChild} className="space-y-2.5 pt-2 border-t border-[#e5dec9]">
              <label htmlFor="dash-cname" className="block text-xs font-bold">Child Name</label>
              <input
                id="dash-cname"
                type="text"
                required
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                placeholder="Child name"
              />
              <label htmlFor="dash-cstage" className="block text-xs font-bold">Stage</label>
              <select
                id="dash-cstage"
                value={childStage}
                onChange={(e) => setChildStage(e.target.value as StageKey)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              >
                <option value="Playgroup">Playgroup (2 to 3)</option>
                <option value="Kindergarten">Kindergarten (3 to 4)</option>
                <option value="Pre-primary">Pre-primary (4 to 6)</option>
                <option value="Primary">Primary (6 to 11)</option>
                <option value="Secondary">Secondary (11 to 16)</option>
              </select>
              <label htmlFor="dash-cage" className="block text-xs font-bold">Age</label>
              <input
                id="dash-cage"
                type="number"
                min={2}
                max={16}
                value={childAge}
                onChange={(e) => setChildAge(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
              <button type="submit" className="w-full bg-[#f5b700] text-[#001f3f] font-bold py-2 rounded-lg text-xs min-h-[38px]">
                Save Child
              </button>
            </form>
          )}
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#e5dec9] space-y-2.5">
          <h2 className="text-xs font-extrabold text-[#92400e]">Connected Learning Tools</h2>
          <div className="space-y-1.5 text-sm font-semibold">
            <Link href="/games" className="block px-3 py-2 rounded-lg hover:bg-[#faf7e8]">Games &amp; Virtual Labs</Link>
            <Link href="/playbooks" className="block px-3 py-2 rounded-lg hover:bg-[#faf7e8]">30 Playbooks</Link>
            <Link href="/activities" className="block px-3 py-2 rounded-lg hover:bg-[#faf7e8]">6-Group Activities</Link>
            <Link href="/journaling" className="block px-3 py-2 rounded-lg hover:bg-[#faf7e8]">Parent &amp; Kid Journals</Link>
            <Link href="/notes" className="block px-3 py-2 rounded-lg hover:bg-[#faf7e8]">Shared Notes</Link>
          </div>
        </div>
      </aside>

      {/* Main Planner Area */}
      <div className="flex-1 space-y-6">
        {/* Banner */}
        <div className="bg-[#001f3f] text-white p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#f5b700]">
              Lakshya Quest: plan your day, track your progress, grow every day
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              Planner &amp; Tracker: {activeChild.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200">
              {activeChild.stage} Mode ({stageMeta.ages}, {stageMeta.lead}): {stageMeta.summary}
            </p>
          </div>
          <div className="bg-white/10 px-4 py-3 rounded-xl border border-white/20 shrink-0">
            <div className="text-xs text-slate-200">Streak &amp; Stars</div>
            <div className="text-lg font-extrabold text-[#f5b700]">
              {activeChild.streakDays} Days | {activeChild.stars} Stars
            </div>
          </div>
        </div>

        {/* 11 Subsection Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-white p-2.5 rounded-2xl border border-[#e5dec9]" role="tablist" aria-label="Planner subsections">
          {SUBSECTIONS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold min-h-[40px] transition-colors ${
                  active ? "bg-[#001f3f] text-white" : "text-[#001f3f] hover:bg-[#faf7e8]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TODAY TAB (Adapts to the 5 stages) */}
        {activeTab === "today" && (
          <div className="space-y-6">
            {activeChild.stage === "Playgroup" || activeChild.stage === "Kindergarten" || activeChild.stage === "Pre-primary" ? (
              <div className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-5">
                <div className="flex flex-wrap justify-between items-center gap-3 border-b border-[#e5dec9] pb-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#001f3f]">
                      My Day: Picture Routine ({activeChild.stage})
                    </h2>
                    <p className="text-xs text-slate-600">
                      {activeChild.stage === "Playgroup"
                        ? "Parent-led large gentle routine steps with warm spoken praise."
                        : "Child taps completed tiles; parent confirms approvals."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(`Great job ${activeChild.name.split(" ")[0]}! Let us check your Morning, Daytime, and Evening steps.`)}
                    className="bg-[#f5b700] text-[#001f3f] font-bold px-4 py-2 rounded-xl text-xs min-h-[40px]"
                  >
                    Mascot Praise Voice
                  </button>
                </div>

                <img
                  src="/images/stage-kindergarten-routine.jpg"
                  alt="Morning sun toothbrush, daytime blocks and sprout, and evening moon storybook tiles"
                  width={1280}
                  height={720}
                  className="w-full h-44 object-cover rounded-xl border border-[#e5dec9]"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(["Morning", "Daytime", "Evening"] as const).map((slot) => {
                    const slotTasks = childTasks.filter((t) => t.timeSlot === slot);
                    return (
                      <div key={slot} className="bg-[#faf7e8] border border-[#e5dec9] p-4 rounded-2xl space-y-3">
                        <h3 className="font-bold text-base text-[#001f3f]">{slot} Routine</h3>
                        {slotTasks.length === 0 ? (
                          <p className="text-xs text-slate-600">No items scheduled for {slot}.</p>
                        ) : (
                          <div className="space-y-2">
                            {slotTasks.map((t) => (
                              <div key={t.id} className="bg-white p-3.5 rounded-xl border border-[#e5dec9] space-y-2">
                                <label className="flex items-start gap-2.5 text-sm font-semibold text-[#001f3f]">
                                  <input
                                    type="checkbox"
                                    checked={t.done}
                                    onChange={() => toggleTaskDone(t.id)}
                                    className="w-5 h-5 mt-0.5"
                                  />
                                  <span className={t.done ? "line-through text-slate-500" : ""}>{t.title}</span>
                                </label>
                                <div className="flex justify-between items-center text-xs">
                                  <span className="text-[#92400e] font-bold">+{t.stars} stars</span>
                                  {t.done && !t.approved && (
                                    <button
                                      type="button"
                                      onClick={() => approveTask(t.id)}
                                      className="bg-[#001f3f] text-white px-2.5 py-1 rounded-md font-bold"
                                    >
                                      Parent Approve
                                    </button>
                                  )}
                                  {t.approved && <span className="text-emerald-800 font-bold">Approved</span>}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-5">
                <div className="flex flex-wrap justify-between items-center gap-3 border-b border-[#e5dec9] pb-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#001f3f]">
                      {activeChild.stage === "Secondary"
                        ? "Study & Exam Schedule (Classes 6 to 10)"
                        : "Daily & Weekly Planner (Classes 1 to 5)"}
                    </h2>
                    <p className="text-xs text-slate-600">
                      Sample schedule items can be checked off, approved, or added below.
                    </p>
                  </div>
                </div>

                {activeChild.stage === "Secondary" && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#faf7e8] p-4 rounded-xl border border-[#e5dec9]">
                    {PLAYBOOKS_CATALOG.slice(0, 3).map((pb) => (
                      <Link key={pb.slug} href={`/playbooks/${pb.slug}`} className="bg-white p-3.5 rounded-xl border border-[#e5dec9] hover:border-[#001f3f] space-y-1">
                        <div className="text-xs font-bold text-[#92400e]">{pb.subject} Playbook</div>
                        <div className="text-sm font-bold text-[#001f3f]">{pb.title}</div>
                        <div className="text-xs text-slate-600">Open Chapter 1 to 7 + Exam</div>
                      </Link>
                    ))}
                  </div>
                )}

                <div className="space-y-2.5">
                  {childTasks.length === 0 ? (
                    <p className="text-sm text-slate-600 p-4 bg-[#fffff0] rounded-xl border border-[#e5dec9]">
                      No tasks yet for {activeChild.name}. Add one using the form below.
                    </p>
                  ) : (
                    childTasks.map((t) => (
                      <div key={t.id} className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-[#e5dec9] bg-[#fffff0]">
                        <label className="flex items-start gap-3 flex-1 min-w-[200px]">
                          <input
                            type="checkbox"
                            checked={t.done}
                            onChange={() => toggleTaskDone(t.id)}
                            className="w-5 h-5 mt-0.5"
                          />
                          <div>
                            <div className={`text-sm font-bold ${t.done ? "line-through text-slate-500" : "text-[#001f3f]"}`}>
                              {t.title}
                            </div>
                            <div className="text-xs text-slate-600">
                              {t.timeSlot} ({t.time}) | {t.category}
                            </div>
                          </div>
                        </label>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#92400e] bg-white px-2.5 py-1 rounded-lg border border-[#e5dec9]">
                            {t.stars} stars
                          </span>
                          {t.done && !t.approved && (
                            <button
                              type="button"
                              onClick={() => approveTask(t.id)}
                              className="bg-[#001f3f] text-white text-xs font-bold px-3 py-1.5 rounded-lg min-h-[36px]"
                            >
                              Approve
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => deleteTask(t.id)}
                            className="text-xs font-bold text-red-700 px-2 py-1"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Add New Task Form */}
            <form onSubmit={handleAddTask} className="bg-white rounded-2xl border border-[#e5dec9] p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-5">
                <label htmlFor="new-task-title" className="block text-xs font-bold text-[#001f3f] mb-1">
                  Add Task or Activity
                </label>
                <input
                  id="new-task-title"
                  type="text"
                  required
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="e.g., Practice 15 mins Circuit Basics"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="new-task-slot" className="block text-xs font-bold text-[#001f3f] mb-1">Time Slot</label>
                <select
                  id="new-task-slot"
                  value={newTaskSlot}
                  onChange={(e) => setNewTaskSlot(e.target.value as PlannerTask["timeSlot"])}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="Morning">Morning</option>
                  <option value="Daytime">Daytime</option>
                  <option value="Evening">Evening</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="new-task-cat" className="block text-xs font-bold text-[#001f3f] mb-1">Category</label>
                <select
                  id="new-task-cat"
                  value={newTaskCat}
                  onChange={(e) => setNewTaskCat(e.target.value as PlannerTask["category"])}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="Learning">Learning</option>
                  <option value="Homework">Homework</option>
                  <option value="Health">Health</option>
                  <option value="Values">Values</option>
                  <option value="Manners">Manners</option>
                  <option value="Creativity">Creativity</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="w-full bg-[#f5b700] text-[#001f3f] font-bold py-2.5 rounded-xl text-sm min-h-[42px]">
                  + Add
                </button>
              </div>
            </form>
          </div>
        )}

        {/* WEEK & MONTH VIEWS */}
        {(activeTab === "week" || activeTab === "month") && (
          <div className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#001f3f]">
              {activeTab === "week" ? "Weekly Planner Overview (Sample)" : "Monthly Rhythm & Milestones (Sample)"}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => (
                <div key={day} className="bg-[#fffff0] border border-[#e5dec9] rounded-xl p-3 space-y-1.5">
                  <div className="text-xs font-extrabold text-[#92400e]">{day}</div>
                  <div className="text-xs text-[#001f3f] font-semibold">
                    {idx % 2 === 0 ? "Routine + Lab" : "Playbook + Reading"}
                  </div>
                  <div className="text-xs text-slate-600">{idx < 5 ? "Active" : "Family Review"}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CHECKLISTS / HOMEWORK / REMINDERS / GOALS / TASKS */}
        {(activeTab === "checklists" ||
          activeTab === "homework" ||
          activeTab === "reminders" ||
          activeTab === "goals" ||
          activeTab === "tasks") && (
          <div className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#001f3f] capitalize">{activeTab}</h2>
            {activeTab === "goals" && (
              <p className="text-xs text-[#92400e] font-bold">
                Note: &quot;Goals&quot; as a menu item is flagged open for owner confirmation in the build brief.
              </p>
            )}
            <div className="space-y-2.5">
              {childTasks
                .filter((t) => (activeTab === "homework" ? t.category === "Homework" : true))
                .map((t) => (
                  <div key={t.id} className="p-3.5 rounded-xl bg-[#fffff0] border border-[#e5dec9] flex justify-between items-center text-sm">
                    <span>
                      <strong>{t.title}</strong> ({t.category})
                    </span>
                    <span className="text-xs font-bold text-[#92400e]">
                      {t.approved ? "Approved" : t.done ? "Waiting Parent Approval" : t.dueDate || t.timeSlot}
                    </span>
                  </div>
                ))}
            </div>

            {pendingApprovals.length > 0 && (
              <div className="bg-[#faf7e8] p-4 rounded-xl border border-[#f5b700] space-y-2">
                <div className="text-sm font-bold text-[#001f3f]">
                  Parent Approvals Queue ({pendingApprovals.length})
                </div>
                {pendingApprovals.map((pa) => (
                  <div key={pa.id} className="flex justify-between items-center text-xs bg-white p-3 rounded-lg border border-[#e5dec9]">
                    <span>{pa.title}</span>
                    <button
                      type="button"
                      onClick={() => approveTask(pa.id)}
                      className="bg-[#001f3f] text-white font-bold px-3 py-1.5 rounded-lg"
                    >
                      Approve (+{pa.stars} stars)
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* GUIDE / UPDATES / REWARDS */}
        {(activeTab === "guide" || activeTab === "updates" || activeTab === "rewards") && (
          <div className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#001f3f]">
              {activeTab === "guide"
                ? `Stage Guide: ${activeChild.stage}`
                : activeTab === "updates"
                ? "Latest Updates"
                : "Progress, Badges & Stickers"}
            </h2>
            {activeTab === "guide" && (
              <div className="space-y-3 text-sm text-slate-700">
                <p>{stageMeta.summary}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {stageGames.map((g) => (
                    <Link key={g.slug} href={`/play/${g.slug}`} className="p-3.5 rounded-xl bg-[#faf7e8] border border-[#e5dec9] font-bold text-[#001f3f] hover:border-[#001f3f]">
                      Recommended: {g.title} ({g.subject})
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {activeTab === "updates" && (
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>25 Lesson2Play virtual labs, science sandboxes, and story games are live in the Games Hub.</li>
                <li>30 interactive Playbooks (210 chapters) are linked for Secondary learners.</li>
                <li>Completed games this session: {completedGames.length}.</li>
              </ul>
            )}
            {activeTab === "rewards" && (
              <div className="space-y-3">
                <div className="text-sm font-bold text-[#001f3f]">
                  Earned Badges ({activeChild.badges.length}): {activeChild.badges.join(", ")}
                </div>
                <p className="text-xs text-slate-600">
                  Sticker collection for younger stages and Approvals stay open for final owner confirmation per the brief.
                </p>
                <Link href="/rewards" className="inline-flex bg-[#f5b700] text-[#001f3f] font-bold px-4 py-2.5 rounded-xl text-xs min-h-[40px] items-center">
                  Open Full Rewards Page
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
