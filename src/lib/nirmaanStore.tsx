"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type StageKey = "Playgroup" | "Kindergarten" | "Pre-primary" | "Primary" | "Secondary";

export interface ChildProfile {
  id: string;
  name: string;
  stage: StageKey;
  gradeLabel: string;
  age: number;
  stars: number;
  streakDays: number;
  badges: string[];
}

export interface PlannerTask {
  id: string;
  childId: string;
  title: string;
  timeSlot: "Morning" | "Daytime" | "Evening";
  time: string;
  category: "Health" | "Learning" | "Values" | "Creativity" | "Manners" | "Homework";
  done: boolean;
  approved: boolean;
  stars: number;
  dueDate?: string;
}

export interface JournalEntry {
  id: string;
  authorType: "parent" | "child";
  authorName: string;
  date: string;
  mood: string;
  title: string;
  body: string;
}

export interface NoteItem {
  id: string;
  title: string;
  author: string;
  category: string;
  content: string;
  updatedAt: string;
}

export interface CustomGameQuestion {
  id: string;
  prompt: string;
  answer: string;
  options: string[];
  hint: string;
}

export interface CustomGame {
  id: string;
  title: string;
  templateId: string;
  subject: string;
  createdAt: string;
  questions: CustomGameQuestion[];
}

export type LanguageCode = "EN" | "ES" | "PT" | "DE";

export interface NirmaanState {
  hydrated: boolean;
  language: LanguageCode;
  parentSignedIn: boolean;
  parentName: string;
  parentEmail: string;
  voiceNarration: boolean;
  answerKeyVisible: boolean;
  children: ChildProfile[];
  activeChildId: string;
  tasks: PlannerTask[];
  completedGames: string[];
  playbookSteps: Record<string, string[]>;
  localPlayMinutes: number;
  customGames: CustomGame[];
  journals: JournalEntry[];
  notes: NoteItem[];
}

const DEFAULT_CHILDREN: ChildProfile[] = [
  {
    id: "aarav",
    name: "Aarav Sharma",
    stage: "Primary",
    gradeLabel: "Class 4",
    age: 9,
    stars: 45,
    streakDays: 5,
    badges: ["Morning Starter", "Circuit Explorer", "Kindness Helper"],
  },
  {
    id: "ananya",
    name: "Ananya Sharma",
    stage: "Kindergarten",
    gradeLabel: "KG-2",
    age: 4,
    stars: 28,
    streakDays: 4,
    badges: ["Happy Brusher", "Word Finder"],
  },
  {
    id: "kabir",
    name: "Kabir Sharma",
    stage: "Secondary",
    gradeLabel: "Class 9",
    age: 14,
    stars: 72,
    streakDays: 7,
    badges: ["Physics Lab Finisher", "Playbook Scholar"],
  },
];

const DEFAULT_TASKS: PlannerTask[] = [
  {
    id: "t-1",
    childId: "aarav",
    title: "Morning stretches & 10 minutes outdoor walk",
    timeSlot: "Morning",
    time: "07:00 AM",
    category: "Health",
    done: true,
    approved: true,
    stars: 10,
  },
  {
    id: "t-2",
    childId: "aarav",
    title: "Complete Circuit Basics lab & record 3 readings",
    timeSlot: "Daytime",
    time: "04:30 PM",
    category: "Learning",
    done: false,
    approved: false,
    stars: 15,
  },
  {
    id: "t-3",
    childId: "aarav",
    title: "Kindness mission: arrange shoes and help set dinner",
    timeSlot: "Evening",
    time: "07:00 PM",
    category: "Manners",
    done: false,
    approved: false,
    stars: 10,
  },
  {
    id: "t-4",
    childId: "aarav",
    title: "Science notebook: Plant growth observation chart",
    timeSlot: "Daytime",
    time: "05:30 PM",
    category: "Homework",
    done: false,
    approved: false,
    stars: 12,
    dueDate: "Tomorrow",
  },
  {
    id: "t-5",
    childId: "ananya",
    title: "Brush teeth & wash face with warm water",
    timeSlot: "Morning",
    time: "07:30 AM",
    category: "Health",
    done: true,
    approved: true,
    stars: 5,
  },
  {
    id: "t-6",
    childId: "ananya",
    title: "LetterVille Bakery errand: match 3 letter sounds",
    timeSlot: "Daytime",
    time: "11:00 AM",
    category: "Learning",
    done: false,
    approved: false,
    stars: 10,
  },
  {
    id: "t-7",
    childId: "ananya",
    title: "Put toys back in the basket before bedtime story",
    timeSlot: "Evening",
    time: "08:00 PM",
    category: "Values",
    done: false,
    approved: false,
    stars: 5,
  },
  {
    id: "t-8",
    childId: "kabir",
    title: "Physics Playbook 1: Forces & Motion Chapter 1 + Lab",
    timeSlot: "Daytime",
    time: "05:00 PM",
    category: "Learning",
    done: false,
    approved: false,
    stars: 20,
    dueDate: "Friday",
  },
  {
    id: "t-9",
    childId: "kabir",
    title: "Practice 15 minutes Chess / Logic Grid",
    timeSlot: "Evening",
    time: "08:15 PM",
    category: "Creativity",
    done: false,
    approved: false,
    stars: 10,
  },
];

const DEFAULT_JOURNALS: JournalEntry[] = [
  {
    id: "j-1",
    authorType: "parent",
    authorName: "Priya Sharma",
    date: "2026-12-21",
    mood: "Proud",
    title: "Evening routine consistency",
    body: "Aarav remembered to set his school uniform ready without a reminder and helped Ananya tidy her blocks.",
  },
  {
    id: "j-2",
    authorType: "child",
    authorName: "Aarav",
    date: "2026-12-21",
    mood: "Curious",
    title: "Lightbulbs in series vs parallel",
    body: "I tested two bulbs in the Circuit Sandbox and saw why parallel bulbs stay bright when one switch opens.",
  },
];

const DEFAULT_NOTES: NoteItem[] = [
  {
    id: "n-1",
    title: "Science Fair Idea: Solar Oven vs Cardboard",
    author: "Kabir",
    category: "Science",
    content: "Test black paper lining vs aluminum foil using the Heat Sandbox insulation rules before building the model.",
    updatedAt: "2026-12-21",
  },
  {
    id: "n-2",
    title: "Weekly Reading List",
    author: "Priya Sharma",
    category: "Routine",
    content: "1. Honest woodcutter folk tale 2. Water cycle diagram 3. 15 mins LetterVille phonics with Ananya.",
    updatedAt: "2026-12-20",
  },
];

const STORAGE_KEY = "nirmaan_lesson2play_state_v1";

interface NirmaanContextValue extends NirmaanState {
  setLanguage: (lang: LanguageCode) => void;
  signInParent: (name: string, email: string) => void;
  signOutParent: () => void;
  setActiveChild: (id: string) => void;
  addChild: (name: string, stage: StageKey, gradeLabel: string, age: number) => void;
  toggleTaskDone: (id: string) => void;
  approveTask: (id: string) => void;
  addTask: (task: Omit<PlannerTask, "id" | "done" | "approved">) => void;
  deleteTask: (id: string) => void;
  recordGameCompletion: (slug: string, starsEarned?: number) => void;
  markPlaybookStep: (chapterKey: string, stepId: string) => void;
  addPlayMinutes: (minutes: number) => void;
  saveCustomGame: (game: Omit<CustomGame, "id" | "createdAt">) => CustomGame;
  addJournalEntry: (entry: Omit<JournalEntry, "id" | "date">) => void;
  addNote: (note: Omit<NoteItem, "id" | "updatedAt">) => void;
  deleteNote: (id: string) => void;
  toggleVoiceNarration: () => void;
  toggleAnswerKey: () => void;
  resetLocalData: () => void;
  speakText: (text: string) => void;
}

const NirmaanContext = createContext<NirmaanContextValue | null>(null);

export function NirmaanProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<NirmaanState>({
    hydrated: false,
    language: "EN",
    parentSignedIn: true,
    parentName: "Priya Sharma",
    parentEmail: "parent@nirmaan.example",
    voiceNarration: true,
    answerKeyVisible: false,
    children: DEFAULT_CHILDREN,
    activeChildId: "aarav",
    tasks: DEFAULT_TASKS,
    completedGames: ["word-factory"],
    playbookSteps: {},
    localPlayMinutes: 14,
    customGames: [],
    journals: DEFAULT_JOURNALS,
    notes: DEFAULT_NOTES,
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<NirmaanState>;
        setState((prev) => ({
          ...prev,
          ...parsed,
          hydrated: true,
        }));
        return;
      }
    } catch {
      // Ignore corrupt storage and fall back to defaults
    }
    setState((prev) => ({ ...prev, hydrated: true }));
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    try {
      const { hydrated: _h, ...serializable } = state;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const speakText = (text: string) => {
    if (!state.voiceNarration || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.96;
      utterance.pitch = 1.05;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore speech synthesis errors
    }
  };

  const value: NirmaanContextValue = {
    ...state,
    setLanguage: (lang) =>
      setState((prev) => ({
        ...prev,
        language: lang,
      })),
    signInParent: (name, email) =>
      setState((prev) => ({
        ...prev,
        parentSignedIn: true,
        parentName: name.trim() || "Parent",
        parentEmail: email.trim(),
      })),
    signOutParent: () =>
      setState((prev) => ({
        ...prev,
        parentSignedIn: false,
      })),
    setActiveChild: (id) =>
      setState((prev) => ({
        ...prev,
        activeChildId: id,
      })),
    addChild: (name, stage, gradeLabel, age) => {
      const newChild: ChildProfile = {
        id: `child-${Date.now()}`,
        name: name.trim(),
        stage,
        gradeLabel: gradeLabel.trim() || stage,
        age,
        stars: 0,
        streakDays: 1,
        badges: ["Welcome Explorer"],
      };
      setState((prev) => ({
        ...prev,
        children: [...prev.children, newChild],
        activeChildId: newChild.id,
      }));
    },
    toggleTaskDone: (id) =>
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
      })),
    approveTask: (id) =>
      setState((prev) => {
        const target = prev.tasks.find((t) => t.id === id);
        if (!target || target.approved) return prev;
        return {
          ...prev,
          tasks: prev.tasks.map((t) => (t.id === id ? { ...t, done: true, approved: true } : t)),
          children: prev.children.map((c) =>
            c.id === target.childId ? { ...c, stars: c.stars + target.stars } : c
          ),
        };
      }),
    addTask: (task) =>
      setState((prev) => ({
        ...prev,
        tasks: [
          {
            ...task,
            id: `t-${Date.now()}`,
            done: false,
            approved: false,
          },
          ...prev.tasks,
        ],
      })),
    deleteTask: (id) =>
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.filter((t) => t.id !== id),
      })),
    recordGameCompletion: (slug, starsEarned = 10) =>
      setState((prev) => {
        const alreadyDone = prev.completedGames.includes(slug);
        return {
          ...prev,
          completedGames: alreadyDone ? prev.completedGames : [...prev.completedGames, slug],
          localPlayMinutes: prev.localPlayMinutes + 3,
          children: prev.children.map((c) =>
            c.id === prev.activeChildId
              ? {
                  ...c,
                  stars: c.stars + starsEarned,
                }
              : c
          ),
        };
      }),
    markPlaybookStep: (chapterKey, stepId) =>
      setState((prev) => {
        const existing = prev.playbookSteps[chapterKey] || [];
        if (existing.includes(stepId)) return prev;
        return {
          ...prev,
          playbookSteps: {
            ...prev.playbookSteps,
            [chapterKey]: [...existing, stepId],
          },
          children: prev.children.map((c) =>
            c.id === prev.activeChildId ? { ...c, stars: c.stars + 3 } : c
          ),
        };
      }),
    addPlayMinutes: (minutes) =>
      setState((prev) => ({
        ...prev,
        localPlayMinutes: prev.localPlayMinutes + minutes,
      })),
    saveCustomGame: (game) => {
      const created: CustomGame = {
        ...game,
        id: `cg-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        customGames: [created, ...prev.customGames],
      }));
      return created;
    },
    addJournalEntry: (entry) =>
      setState((prev) => ({
        ...prev,
        journals: [
          {
            ...entry,
            id: `j-${Date.now()}`,
            date: new Date().toISOString().slice(0, 10),
          },
          ...prev.journals,
        ],
      })),
    addNote: (note) =>
      setState((prev) => ({
        ...prev,
        notes: [
          {
            ...note,
            id: `n-${Date.now()}`,
            updatedAt: new Date().toISOString().slice(0, 10),
          },
          ...prev.notes,
        ],
      })),
    deleteNote: (id) =>
      setState((prev) => ({
        ...prev,
        notes: prev.notes.filter((n) => n.id !== id),
      })),
    toggleVoiceNarration: () =>
      setState((prev) => ({ ...prev, voiceNarration: !prev.voiceNarration })),
    toggleAnswerKey: () =>
      setState((prev) => ({ ...prev, answerKeyVisible: !prev.answerKeyVisible })),
    resetLocalData: () => {
      localStorage.removeItem(STORAGE_KEY);
      setState({
        hydrated: true,
        language: "EN",
        parentSignedIn: true,
        parentName: "Priya Sharma",
        parentEmail: "parent@nirmaan.example",
        voiceNarration: true,
        answerKeyVisible: false,
        children: DEFAULT_CHILDREN,
        activeChildId: "aarav",
        tasks: DEFAULT_TASKS,
        completedGames: ["word-factory"],
        playbookSteps: {},
        localPlayMinutes: 14,
        customGames: [],
        journals: DEFAULT_JOURNALS,
        notes: DEFAULT_NOTES,
      });
    },
    speakText,
  };

  return <NirmaanContext.Provider value={value}>{children}</NirmaanContext.Provider>;
}

export function useNirmaan() {
  const ctx = useContext(NirmaanContext);
  if (!ctx) throw new Error("useNirmaan must be used inside NirmaanProvider");
  return ctx;
}
