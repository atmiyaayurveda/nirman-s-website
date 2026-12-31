"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { StageKey } from "@/data/sections";
import { todayKey, weekKey } from "@/lib/progress";

export type { StageKey };

export interface ChildProfile {
  id: string;
  firstName: string;
  stage: StageKey;
  gradeLabel: string;
  age: number;
  stars: number;
  streakDays: number;
  badges: string[];
}

export interface SchoolTiming {
  id: string;
  childId: string;
  weekday: string;
  start: string;
  end: string;
  label: string;
}

export interface PlannerTask {
  id: string;
  childId: string;
  title: string;
  timeSlot: "Morning" | "Daytime" | "Evening";
  time: string;
  category: string;
  done: boolean;
  approved: boolean;
  stars: number;
  date: string;
  source?: string;
}

export interface ChecklistItem {
  id: string;
  childId: string;
  title: string;
  done: boolean;
}

export interface ReminderItem {
  id: string;
  childId: string;
  title: string;
  time: string;
  repeat: string;
}

export interface GoalItem {
  id: string;
  childId: string;
  title: string;
  target: number;
  progress: number;
}

export interface HomeworkItem {
  id: string;
  childId: string;
  subject: string;
  title: string;
  due: string;
  done: boolean;
}

export interface JournalEntry {
  id: string;
  authorType: "parent" | "child";
  authorName: string;
  date: string;
  mood: string;
  title: string;
  body: string;
  sample?: boolean;
}

export interface NoteItem {
  id: string;
  title: string;
  author: string;
  category: string;
  content: string;
  updatedAt: string;
  sample?: boolean;
}

export interface FamilyCreation {
  id: string;
  format: "Quiz" | "Match Cards" | "Story Path";
  title: string;
  createdBy: "parent" | "child";
  approved: boolean;
  payload: string;
}

export interface FriendGroup {
  id: string;
  name: string;
  type: "class" | "building" | "friends";
  inviteCode: string;
  memberParentIds: string[];
  sample?: boolean;
}

export interface GroupActivity {
  id: string;
  groupId: string;
  title: string;
  when: string;
  host: string;
  rsvp: Record<string, "yes" | "no">;
}

export interface ConsentRecord {
  status: "none" | "placeholder-recorded" | "withdrawn";
  method: string;
  time: string | null;
}

export interface ParentAccount {
  id: string;
  name: string;
  email: string;
  mobile: string;
  emailVerified: boolean;
  mobileVerified: boolean;
  consent: ConsentRecord;
}

export interface NirmaanState {
  hydrated: boolean;
  sampleMode: boolean;
  parentSignedIn: boolean;
  parent: ParentAccount | null;
  soundOn: boolean;
  reduceMotion: boolean;
  hideMascot: boolean;
  voiceNarration: boolean;
  children: ChildProfile[];
  activeChildId: string;
  tasks: PlannerTask[];
  checklists: ChecklistItem[];
  reminders: ReminderItem[];
  goals: GoalItem[];
  homework: HomeworkItem[];
  timings: SchoolTiming[];
  journals: JournalEntry[];
  notes: NoteItem[];
  weekly: Record<string, { story: boolean; card: boolean; activity: boolean; week: string }>;
  lessons: Record<string, string[]>;
  creations: FamilyCreation[];
  groups: FriendGroup[];
  groupActivities: GroupActivity[];
  certificates: { id: string; childId: string; title: string }[];
}

const STORAGE_KEY = "nirmaan_site_state_v1";
const OLD_STORAGE_KEY = "nirmaan_lesson2play_state_v1";

const SAMPLE_CHILDREN: ChildProfile[] = [
  { id: "aarav", firstName: "Aarav", stage: "Primary", gradeLabel: "Class 4", age: 9, stars: 45, streakDays: 5, badges: ["Morning Starter", "Kindness Helper"] },
  { id: "ananya", firstName: "Ananya", stage: "Kindergarten", gradeLabel: "KG-2", age: 4, stars: 28, streakDays: 4, badges: ["Happy Brusher"] },
  { id: "kabir", firstName: "Kabir", stage: "Secondary", gradeLabel: "Class 9", age: 14, stars: 72, streakDays: 7, badges: ["Steady Practice"] },
  { id: "meera", firstName: "Meera", stage: "Pre-primary", gradeLabel: "Nursery", age: 5, stars: 12, streakDays: 2, badges: [] },
  { id: "riya", firstName: "Riya", stage: "Playgroup", gradeLabel: "Playgroup", age: 3, stars: 6, streakDays: 1, badges: [] },
];

function today() {
  return todayKey();
}

const SAMPLE_TASKS: PlannerTask[] = [
  { id: "t-1", childId: "aarav", title: "Morning stretches and a short walk", timeSlot: "Morning", time: "07:00", category: "Health", done: true, approved: true, stars: 10, date: today() },
  { id: "t-2", childId: "aarav", title: "Read a story for 20 minutes", timeSlot: "Daytime", time: "16:30", category: "Learning", done: false, approved: false, stars: 10, date: today() },
  { id: "t-3", childId: "aarav", title: "Kindness mission: set the table", timeSlot: "Evening", time: "19:00", category: "Manners", done: false, approved: false, stars: 10, date: today() },
  { id: "t-4", childId: "ananya", title: "Brush teeth and wash face", timeSlot: "Morning", time: "07:30", category: "Health", done: true, approved: true, stars: 5, date: today() },
  { id: "t-5", childId: "kabir", title: "Revise one science topic", timeSlot: "Daytime", time: "17:00", category: "Learning", done: false, approved: false, stars: 10, date: today() },
];

const SAMPLE_PARENT: ParentAccount = {
  id: "sample-parent",
  name: "Sample Parent",
  email: "sample.parent@example.com",
  mobile: "9000000000",
  emailVerified: true,
  mobileVerified: true,
  consent: { status: "placeholder-recorded", method: "Placeholder — method Open", time: "2026-12-31T08:00:00+05:30" },
};

function emptyState(): NirmaanState {
  return {
    hydrated: false,
    sampleMode: false,
    parentSignedIn: false,
    parent: null,
    soundOn: false,
    reduceMotion: false,
    hideMascot: false,
    voiceNarration: true,
    children: [],
    activeChildId: "",
    tasks: [],
    checklists: [],
    reminders: [],
    goals: [],
    homework: [],
    timings: [],
    journals: [],
    notes: [],
    weekly: {},
    lessons: {},
    creations: [],
    groups: [],
    groupActivities: [],
    certificates: [],
  };
}

function sampleState(): NirmaanState {
  return {
    ...emptyState(),
    hydrated: true,
    sampleMode: true,
    parentSignedIn: true,
    parent: SAMPLE_PARENT,
    children: SAMPLE_CHILDREN,
    activeChildId: "aarav",
    tasks: SAMPLE_TASKS,
    checklists: [
      { id: "c1", childId: "aarav", title: "Pack the school bag", done: true },
      { id: "c2", childId: "aarav", title: "Fill the water bottle", done: false },
    ],
    reminders: [{ id: "r1", childId: "aarav", title: "Homework time", time: "17:00", repeat: "Weekdays" }],
    goals: [{ id: "g1", childId: "aarav", title: "Read four stories this week", target: 4, progress: 1 }],
    homework: [{ id: "h1", childId: "aarav", subject: "Maths", title: "Practice page 12", due: "Tomorrow", done: false }],
    timings: [
      { id: "tm1", childId: "aarav", weekday: "Monday", start: "08:00", end: "14:00", label: "School" },
      { id: "tm2", childId: "ananya", weekday: "Monday", start: "09:00", end: "12:30", label: "Kindergarten" },
    ],
    journals: [
      { id: "j1", authorType: "parent", authorName: "Sample Parent", date: "2026-12-21", mood: "Proud", title: "Evening routine", body: "Aarav set out the school uniform without a reminder.", sample: true },
      { id: "j2", authorType: "child", authorName: "Aarav", date: "2026-12-21", mood: "Curious", title: "A plant on the sill", body: "I watered the tulsi plant and counted the new leaves.", sample: true },
    ],
    notes: [
      { id: "n1", title: "Reading list", author: "Sample Parent", category: "Routine", content: "1. Gratitude story  2. Healthy plate card  3. Family Time jar activity", updatedAt: "2026-12-20", sample: true },
      { id: "n2", title: "Kindness idea", author: "Aarav", category: "Values", content: "Help Ananya find her water bottle before school.", updatedAt: "2026-12-21", sample: true },
    ],
    groups: [
      {
        id: "grp-sample",
        name: "Sample Class Friends",
        type: "class",
        inviteCode: "SAMPLE1",
        memberParentIds: ["sample-parent"],
        sample: true,
      },
    ],
    creations: [
      { id: "fc1", format: "Quiz", title: "Festival Quiz", createdBy: "parent", approved: true, payload: "Sample parent-made quiz" },
      { id: "fc2", format: "Quiz", title: "Quiz for Didi", createdBy: "child", approved: false, payload: "Waiting for parent approval" },
    ],
  };
}

function migrateOld(raw: string): Partial<NirmaanState> | null {
  try {
    const old = JSON.parse(raw) as Record<string, unknown>;
    const children = Array.isArray(old.children)
      ? (old.children as Array<Record<string, unknown>>).map((c) => ({
          id: String(c.id || `child-${Math.random()}`),
          firstName: String(c.name || c.firstName || "Child").split(" ")[0],
          stage: (c.stage as StageKey) || "Primary",
          gradeLabel: String(c.gradeLabel || c.stage || "Primary"),
          age: Number(c.age || 8),
          stars: Number(c.stars || 0),
          streakDays: Number(c.streakDays || 0),
          badges: Array.isArray(c.badges) ? (c.badges as string[]).filter((b) => !/playbook|circuit|lab/i.test(b)) : [],
        }))
      : [];
    return {
      children,
      activeChildId: String(old.activeChildId || children[0]?.id || ""),
      tasks: Array.isArray(old.tasks) ? (old.tasks as PlannerTask[]) : [],
      journals: Array.isArray(old.journals) ? (old.journals as JournalEntry[]) : [],
      notes: Array.isArray(old.notes) ? (old.notes as NoteItem[]) : [],
      parentSignedIn: false,
      sampleMode: false,
    };
  } catch {
    return null;
  }
}

interface Store extends NirmaanState {
  activeChild: ChildProfile | null;
  viewSampleFamily: () => void;
  signInParent: (input: { name: string; email: string; mobile?: string }) => void;
  signOutParent: () => void;
  completeSignup: (input: { name: string; email: string; mobile: string; consent: boolean }) => void;
  verifyPlaceholder: (kind: "email" | "mobile") => void;
  withdrawConsent: () => void;
  setActiveChild: (id: string) => void;
  addChild: (firstName: string, stage: StageKey, gradeLabel: string, age: number) => void;
  toggleTaskDone: (id: string) => void;
  approveTask: (id: string) => void;
  addTask: (task: Omit<PlannerTask, "id" | "done" | "approved" | "date"> & { date?: string }) => void;
  addTiming: (timing: Omit<SchoolTiming, "id">) => void;
  toggleChecklist: (id: string) => void;
  addJournalEntry: (entry: Omit<JournalEntry, "id" | "date">) => void;
  addNote: (note: Omit<NoteItem, "id" | "updatedAt">) => void;
  deleteNote: (id: string) => void;
  markWeekly: (childId: string, step: "story" | "card" | "activity") => void;
  markLessonStep: (childId: string, lesson: string, step: string) => void;
  addCreation: (item: Omit<FamilyCreation, "id" | "approved">) => void;
  approveCreation: (id: string) => void;
  createGroup: (name: string, type: FriendGroup["type"]) => { ok: boolean; message: string; code?: string };
  joinGroup: (code: string) => { ok: boolean; message: string };
  addGroupActivity: (activity: Omit<GroupActivity, "id" | "rsvp">) => void;
  rsvpActivity: (id: string, reply: "yes" | "no") => void;
  addCertificate: (childId: string, title: string) => void;
  awardBadge: (childId: string, badge: string) => void;
  setSoundOn: (on: boolean) => void;
  setReduceMotion: (on: boolean) => void;
  setHideMascot: (on: boolean) => void;
  speakText: (text: string) => void;
  resetLocalData: () => void;
  canCreateGroup: () => { ok: boolean; message: string };
}

const Ctx = createContext<Store | null>(null);

export function NirmaanProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<NirmaanState>(emptyState);

  useEffect(() => {
    // Local storage is an external store; hydrate after mount so the server HTML stays signed out.
    try {
      const current = localStorage.getItem(STORAGE_KEY);
      if (current) {
        const parsed = JSON.parse(current) as Partial<NirmaanState>;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from localStorage after mount
        setState({ ...emptyState(), ...parsed, hydrated: true, parentSignedIn: Boolean(parsed.parentSignedIn) });
        return;
      }
      const old = localStorage.getItem(OLD_STORAGE_KEY);
      if (old) {
        const migrated = migrateOld(old);
        const next = { ...emptyState(), ...migrated, hydrated: true };
        setState(next);
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...next, hydrated: undefined }));
        localStorage.removeItem(OLD_STORAGE_KEY);
        return;
      }
    } catch {
      // Ignore corrupt storage.
    }
    setState((prev) => ({ ...prev, hydrated: true }));
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    const { hydrated: _h, ...serializable } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
    document.documentElement.dataset.stage = state.children.find((c) => c.id === state.activeChildId)?.stage || "Primary";
    document.documentElement.classList.toggle("reduce-motion", state.reduceMotion);
  }, [state]);

  const speakText = (text: string) => {
    if (!state.voiceNarration || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.96;
    window.speechSynthesis.speak(utterance);
  };

  const canCreateGroup = () => {
    if (!state.parentSignedIn || !state.parent) return { ok: false, message: "Log in as a parent to create a group." };
    if (!state.parent.emailVerified || !state.parent.mobileVerified) {
      return { ok: false, message: "Verify both mobile number and email before creating a group." };
    }
    return { ok: true, message: "" };
  };

  const value: Store = (() => {
    const activeChild = state.children.find((c) => c.id === state.activeChildId) || state.children[0] || null;
    return {
      ...state,
      activeChild,
      viewSampleFamily: () => setState({ ...sampleState(), soundOn: state.soundOn, reduceMotion: state.reduceMotion, hideMascot: state.hideMascot }),
      signInParent: ({ name, email, mobile }) =>
        setState((prev) => ({
          ...prev,
          parentSignedIn: true,
          sampleMode: false,
          parent: {
            id: prev.parent?.id || `parent-${Date.now()}`,
            name: name.trim() || "Parent",
            email: email.trim(),
            mobile: mobile?.trim() || prev.parent?.mobile || "",
            emailVerified: prev.parent?.emailVerified || false,
            mobileVerified: prev.parent?.mobileVerified || false,
            consent: prev.parent?.consent || { status: "none", method: "Open", time: null },
          },
        })),
      signOutParent: () => setState((prev) => ({ ...emptyState(), hydrated: true, soundOn: prev.soundOn, reduceMotion: prev.reduceMotion })),
      completeSignup: ({ name, email, mobile, consent }) =>
        setState((prev) => ({
          ...prev,
          parentSignedIn: true,
          sampleMode: false,
          parent: {
            id: `parent-${Date.now()}`,
            name: name.trim(),
            email: email.trim(),
            mobile: mobile.trim(),
            emailVerified: false,
            mobileVerified: false,
            consent: consent
              ? { status: "placeholder-recorded", method: "Placeholder — method Open", time: new Date().toISOString() }
              : { status: "none", method: "Open", time: null },
          },
        })),
      verifyPlaceholder: (kind) =>
        setState((prev) =>
          prev.parent
            ? { ...prev, parent: { ...prev.parent, emailVerified: kind === "email" ? true : prev.parent.emailVerified, mobileVerified: kind === "mobile" ? true : prev.parent.mobileVerified } }
            : prev
        ),
      withdrawConsent: () =>
        setState((prev) =>
          prev.parent ? { ...prev, parent: { ...prev.parent, consent: { status: "withdrawn", method: prev.parent.consent.method, time: new Date().toISOString() } } } : prev
        ),
      setActiveChild: (id) => setState((prev) => ({ ...prev, activeChildId: id })),
      addChild: (firstName, stage, gradeLabel, age) => {
        const child: ChildProfile = { id: `child-${Date.now()}`, firstName: firstName.trim(), stage, gradeLabel, age, stars: 0, streakDays: 1, badges: [] };
        setState((prev) => ({ ...prev, children: [...prev.children, child], activeChildId: child.id }));
      },
      toggleTaskDone: (id) => setState((prev) => ({ ...prev, tasks: prev.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) })),
      approveTask: (id) =>
        setState((prev) => {
          const target = prev.tasks.find((t) => t.id === id);
          if (!target) return prev;
          return {
            ...prev,
            tasks: prev.tasks.map((t) => (t.id === id ? { ...t, done: true, approved: true } : t)),
            children: prev.children.map((c) => (c.id === target.childId ? { ...c, stars: c.stars + target.stars } : c)),
          };
        }),
      addTask: (task) =>
        setState((prev) => ({
          ...prev,
          tasks: [{ ...task, id: `t-${Date.now()}`, done: false, approved: false, date: task.date || today() }, ...prev.tasks],
        })),
      addTiming: (timing) => setState((prev) => ({ ...prev, timings: [...prev.timings, { ...timing, id: `tm-${Date.now()}` }] })),
      toggleChecklist: (id) => setState((prev) => ({ ...prev, checklists: prev.checklists.map((c) => (c.id === id ? { ...c, done: !c.done } : c)) })),
      addJournalEntry: (entry) =>
        setState((prev) => ({ ...prev, journals: [{ ...entry, id: `j-${Date.now()}`, date: today() }, ...prev.journals] })),
      addNote: (note) => setState((prev) => ({ ...prev, notes: [{ ...note, id: `n-${Date.now()}`, updatedAt: today() }, ...prev.notes] })),
      deleteNote: (id) => setState((prev) => ({ ...prev, notes: prev.notes.filter((n) => n.id !== id) })),
      markWeekly: (childId, step) =>
        setState((prev) => {
          const week = weekKey();
          const current = prev.weekly[childId]?.week === week ? prev.weekly[childId] : { story: false, card: false, activity: false, week };
          const next = { ...current, [step]: true, week };
          const complete = next.story && next.card && next.activity;
          return {
            ...prev,
            weekly: { ...prev.weekly, [childId]: next },
            children: complete
              ? prev.children.map((c) => (c.id === childId && !c.badges.includes("Gratitude Week") ? { ...c, badges: [...c.badges, "Gratitude Week"] } : c))
              : prev.children,
          };
        }),
      markLessonStep: (childId, lesson, step) =>
        setState((prev) => {
          const key = `${childId}:${lesson}`;
          const existing = prev.lessons[key] || [];
          if (existing.includes(step)) return prev;
          return { ...prev, lessons: { ...prev.lessons, [key]: [...existing, step] } };
        }),
      addCreation: (item) =>
        setState((prev) => ({
          ...prev,
          creations: [{ ...item, id: `fc-${Date.now()}`, approved: item.createdBy === "parent" }, ...prev.creations],
        })),
      approveCreation: (id) => setState((prev) => ({ ...prev, creations: prev.creations.map((c) => (c.id === id ? { ...c, approved: true } : c)) })),
      createGroup: (name, type) => {
        const gate = canCreateGroup();
        if (!gate.ok) return gate;
        const code = Math.random().toString(36).slice(2, 8).toUpperCase();
        const group: FriendGroup = { id: `grp-${Date.now()}`, name, type, inviteCode: code, memberParentIds: [state.parent!.id] };
        setState((prev) => ({ ...prev, groups: [group, ...prev.groups] }));
        return { ok: true, message: "Group created.", code };
      },
      joinGroup: (code) => {
        if (!state.parentSignedIn) return { ok: false, message: "Log in as a parent to join." };
        const group = state.groups.find((g) => g.inviteCode.toUpperCase() === code.toUpperCase());
        if (!group) return { ok: false, message: "That invite link is not valid." };
        setState((prev) => ({
          ...prev,
          groups: prev.groups.map((g) =>
            g.id === group.id && prev.parent && !g.memberParentIds.includes(prev.parent.id)
              ? { ...g, memberParentIds: [...g.memberParentIds, prev.parent.id] }
              : g
          ),
        }));
        return { ok: true, message: "Joined the group." };
      },
      addGroupActivity: (activity) => setState((prev) => ({ ...prev, groupActivities: [{ ...activity, id: `ga-${Date.now()}`, rsvp: {} }, ...prev.groupActivities] })),
      rsvpActivity: (id, reply) =>
        setState((prev) => ({
          ...prev,
          groupActivities: prev.groupActivities.map((a) => (a.id === id && prev.parent ? { ...a, rsvp: { ...a.rsvp, [prev.parent.id]: reply } } : a)),
        })),
      addCertificate: (childId, title) => setState((prev) => ({ ...prev, certificates: [...prev.certificates, { id: `cert-${Date.now()}`, childId, title }] })),
      awardBadge: (childId, badge) =>
        setState((prev) => ({
          ...prev,
          children: prev.children.map((c) => (c.id === childId && !c.badges.includes(badge) ? { ...c, badges: [...c.badges, badge] } : c)),
        })),
      setSoundOn: (on) => setState((prev) => ({ ...prev, soundOn: on })),
      setReduceMotion: (on) => setState((prev) => ({ ...prev, reduceMotion: on })),
      setHideMascot: (on) => setState((prev) => ({ ...prev, hideMascot: on })),
      speakText,
      resetLocalData: () => {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(OLD_STORAGE_KEY);
        setState({ ...emptyState(), hydrated: true });
      },
      canCreateGroup,
    };
  })();

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useNirmaan() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useNirmaan must be used inside NirmaanProvider");
  return ctx;
}

export function dailyProgress(tasks: PlannerTask[], childId: string) {
  const list = tasks.filter((t) => t.childId === childId && t.date === today());
  return { done: list.filter((t) => t.done).length, total: list.length };
}

export function weeklyProgress(weekly: NirmaanState["weekly"], childId: string) {
  const current = weekly[childId];
  if (!current || current.week !== weekKey()) return { done: 0, total: 3 };
  return { done: [current.story, current.card, current.activity].filter(Boolean).length, total: 3 };
}
