"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useNirmaan, type StageKey } from "@/lib/nirmaanStore";

export default function SettingsPage() {
  const {
    parentSignedIn,
    parentName,
    parentEmail,
    signInParent,
    signOutParent,
    voiceNarration,
    toggleVoiceNarration,
    answerKeyVisible,
    toggleAnswerKey,
    children,
    activeChildId,
    setActiveChild,
    addChild,
    resetLocalData,
  } = useNirmaan();

  const [newName, setNewName] = useState("");
  const [newStage, setNewStage] = useState<StageKey>("Primary");
  const [newGrade, setNewGrade] = useState("");
  const [newAge, setNewAge] = useState("8");
  const [statusMessage, setStatusMessage] = useState("");

  const handleAddChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addChild(newName, newStage, newGrade || newStage, Number(newAge) || 8);
    setNewName("");
    setNewGrade("");
    setStatusMessage("Added new child profile and switched Planner to their stage.");
  };

  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5dec9] pb-5">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#001f3f]">Account &amp; Family Settings</h1>
          <p className="text-sm text-slate-700 mt-1">
            Manage parent supervision, child stages, voice read-aloud, and Playbook Answer Key preferences.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="bg-[#001f3f] text-white font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px] inline-flex items-center"
        >
          Open Planner &amp; Tracker
        </Link>
      </div>

      {statusMessage && (
        <div role="status" className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 rounded-xl text-sm font-medium">
          {statusMessage}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Parent Auth Status */}
        <section className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#001f3f]">Parent Account</h2>
          <div className="bg-[#faf7e8] p-4 rounded-xl border border-[#e5dec9] text-sm space-y-1">
            <div><strong>Status:</strong> {parentSignedIn ? "Signed in" : "Signed out"}</div>
            <div><strong>Name:</strong> {parentName}</div>
            <div><strong>Email:</strong> {parentEmail}</div>
          </div>
          <div className="flex flex-wrap gap-3">
            {parentSignedIn ? (
              <button
                type="button"
                onClick={() => {
                  signOutParent();
                  setStatusMessage("Signed out of parent controls.");
                }}
                className="border border-[#001f3f] text-[#001f3f] font-bold px-4 py-2.5 rounded-xl text-sm min-h-[44px]"
              >
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  signInParent("Priya Sharma", "parent@nirmaan.example");
                  setStatusMessage("Signed back in as Priya Sharma.");
                }}
                className="bg-[#001f3f] text-white font-bold px-4 py-2.5 rounded-xl text-sm min-h-[44px]"
              >
                Sign In Demo Parent
              </button>
            )}
            <Link
              href="/auth/login"
              className="bg-slate-100 hover:bg-slate-200 text-[#001f3f] font-semibold px-4 py-2.5 rounded-xl text-sm min-h-[44px] inline-flex items-center"
            >
              Switch Email
            </Link>
          </div>
        </section>

        {/* Audio & Teacher/Parent Controls */}
        <section className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#001f3f]">Learning &amp; Audio Controls</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4 p-3 rounded-xl bg-[#fffff0] border border-[#e5dec9]">
              <div>
                <div className="text-sm font-bold text-[#001f3f]">Voice Read-Aloud Narration</div>
                <div className="text-xs text-slate-600">Uses browser speech synthesis in Playbooks, LetterVille, and Guide.</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={voiceNarration}
                onClick={toggleVoiceNarration}
                className={`px-4 py-2 rounded-lg text-xs font-bold min-h-[40px] ${
                  voiceNarration ? "bg-[#001f3f] text-white" : "bg-slate-200 text-slate-800"
                }`}
              >
                {voiceNarration ? "On" : "Off"}
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 p-3 rounded-xl bg-[#fffff0] border border-[#e5dec9]">
              <div>
                <div className="text-sm font-bold text-[#001f3f]">Playbooks Answer Key</div>
                <div className="text-xs text-slate-600">Off by default for students; toggle on for parent or teacher review.</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={answerKeyVisible}
                onClick={toggleAnswerKey}
                className={`px-4 py-2 rounded-lg text-xs font-bold min-h-[40px] ${
                  answerKeyVisible ? "bg-[#001f3f] text-white" : "bg-slate-200 text-slate-800"
                }`}
              >
                {answerKeyVisible ? "Visible" : "Hidden"}
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Children Management */}
      <section className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-5">
        <h2 className="text-lg font-bold text-[#001f3f]">Child Profiles (Playgroup to 10th Standard)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {children.map((child) => {
            const active = child.id === activeChildId;
            return (
              <div
                key={child.id}
                className={`p-4 rounded-xl border space-y-2 ${
                  active ? "bg-[#001f3f] text-white border-[#001f3f]" : "bg-[#fffff0] text-[#001f3f] border-[#e5dec9]"
                }`}
              >
                <div className="font-bold text-base">{child.name}</div>
                <div className={`text-xs ${active ? "text-[#f5b700]" : "text-[#92400e]"} font-semibold`}>
                  {child.stage} ({child.gradeLabel}, Age {child.age})
                </div>
                <div className={`text-xs ${active ? "text-slate-200" : "text-slate-600"}`}>
                  {child.stars} stars, {child.streakDays}-day streak
                </div>
                <button
                  type="button"
                  onClick={() => setActiveChild(child.id)}
                  className={`w-full py-2 rounded-lg text-xs font-bold min-h-[38px] ${
                    active ? "bg-[#f5b700] text-[#001f3f]" : "bg-[#001f3f] text-white"
                  }`}
                >
                  {active ? "Currently Selected" : "Select Child"}
                </button>
              </div>
            );
          })}
        </div>

        <form onSubmit={handleAddChild} className="bg-[#faf7e8] p-4 rounded-xl border border-[#e5dec9] grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
          <div>
            <label htmlFor="add-child-name" className="block text-xs font-bold text-[#001f3f] mb-1">
              Child Name
            </label>
            <input
              id="add-child-name"
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Meera Sharma"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
            />
          </div>
          <div>
            <label htmlFor="add-child-stage" className="block text-xs font-bold text-[#001f3f] mb-1">
              Stage
            </label>
            <select
              id="add-child-stage"
              value={newStage}
              onChange={(e) => setNewStage(e.target.value as StageKey)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
            >
              <option value="Playgroup">Playgroup</option>
              <option value="Kindergarten">Kindergarten</option>
              <option value="Pre-primary">Pre-primary</option>
              <option value="Primary">Primary</option>
              <option value="Secondary">Secondary</option>
            </select>
          </div>
          <div>
            <label htmlFor="add-child-grade" className="block text-xs font-bold text-[#001f3f] mb-1">
              Class / Label
            </label>
            <input
              id="add-child-grade"
              type="text"
              value={newGrade}
              onChange={(e) => setNewGrade(e.target.value)}
              placeholder="Class 6"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
            />
          </div>
          <div>
            <label htmlFor="add-child-age" className="block text-xs font-bold text-[#001f3f] mb-1">
              Age
            </label>
            <input
              id="add-child-age"
              type="number"
              min={2}
              max={16}
              value={newAge}
              onChange={(e) => setNewAge(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
            />
          </div>
          <button
            type="submit"
            className="bg-[#001f3f] hover:bg-[#0a2a4d] text-white font-bold px-4 py-2.5 rounded-lg text-sm min-h-[42px]"
          >
            Add Child
          </button>
        </form>
      </section>

      <section className="bg-white rounded-2xl border border-red-200 p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-[#001f3f]">Reset Local Demo Data</h2>
          <p className="text-xs text-slate-600">Clears locally saved tasks, custom builder games, journals, and star balances.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            resetLocalData();
            setStatusMessage("Local storage reset to default Nirmaan sample state.");
          }}
          className="bg-red-700 hover:bg-red-800 text-white font-bold px-4 py-2.5 rounded-xl text-sm min-h-[44px]"
        >
          Reset Local Data
        </button>
      </section>
    </div>
  );
}
