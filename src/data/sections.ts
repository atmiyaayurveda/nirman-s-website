export type StageKey = "Playgroup" | "Kindergarten" | "Pre-primary" | "Primary" | "Secondary";

export const STAGES: { stage: StageKey; ages: string; lead: string; summary: string }[] = [
  { stage: "Playgroup", ages: "Ages 2 to 3", lead: "Parent-led", summary: "Large pictures, a few gentle routines, and warm spoken praise." },
  { stage: "Kindergarten", ages: "Ages 3 to 4", lead: "Parent-guided", summary: "Morning, daytime and evening picture tiles. The child taps; a parent confirms." },
  { stage: "Pre-primary", ages: "Ages 4 to 6", lead: "Shared", summary: "Pictures with short words, simple checklists and small badges." },
  { stage: "Primary", ages: "Classes 1 to 5", lead: "Child-led with review", summary: "Daily, weekly and monthly plans, homework, goals and stars." },
  { stage: "Secondary", ages: "Classes 6 to 10", lead: "Self-managed", summary: "Subject plans, exam and revision schedules, and personal goals." },
];

export type CategoryId =
  | "family"
  | "learning"
  | "play"
  | "journal"
  | "community"
  | "sports"
  | "heroes"
  | "health";

export interface SiteSection {
  id: number;
  name: string;
  href: string;
  summary: string;
}

export interface SiteCategory {
  id: CategoryId;
  roman: string;
  menuLabel: string;
  title: string;
  href: string;
  tagline: string;
  sections: SiteSection[];
}

export const CATEGORIES: SiteCategory[] = [
  {
    id: "family",
    roman: "I",
    menuLabel: "Family",
    title: "Family & Planning",
    href: "/family",
    tagline: "Plan the day, and spend ten quiet minutes together.",
    sections: [
      { id: 1, name: "Parent Account", href: "/dashboard", summary: "Sign up, manage children, and open the Planner & Tracker." },
      { id: 2, name: "Family Time", href: "/family-time", summary: "One 10-minute activity a day for parent and child." },
    ],
  },
  {
    id: "learning",
    roman: "II",
    menuLabel: "Learning",
    title: "Learning & Content",
    href: "/learning-content",
    tagline: "Cards, videos, stories and value lessons.",
    sections: [
      { id: 3, name: "Card Section", href: "/cards", summary: "Health, Inspirational, Educational and Motivational card sets." },
      { id: 4, name: "Learning Section", href: "/learning", summary: "Videos for learning and revision, plus Value Lessons." },
      { id: 5, name: "Stories", href: "/stories", summary: "Short picture stories, each teaching one value." },
    ],
  },
  {
    id: "play",
    roman: "III",
    menuLabel: "Play",
    title: "Play & Engagement",
    href: "/play",
    tagline: "Calm games, making, a weekly theme, and earned rewards.",
    sections: [
      { id: 6, name: "Games & Quiz", href: "/games", summary: "Calm games, quizzes and simple experiments." },
      { id: 7, name: "Activities", href: "/activities", summary: "Hands-on activities in six groups, plus Make & Do." },
      { id: 8, name: "Weekly Challenge", href: "/weekly-challenge", summary: "One theme a week: story, value card, activity and badge." },
      { id: 9, name: "Rewards & Achievements", href: "/rewards", summary: "Badges, levels, stars, streaks and certificates." },
    ],
  },
  {
    id: "journal",
    roman: "IV",
    menuLabel: "Journal",
    title: "Reflection & Writing",
    href: "/journal",
    tagline: "A private place to write and keep notes.",
    sections: [
      { id: 10, name: "Journaling", href: "/journaling", summary: "Parents' Journal and Kids' Journal." },
      { id: 11, name: "Notes", href: "/notes", summary: "A shared notes space for the family." },
    ],
  },
  {
    id: "community",
    roman: "V",
    menuLabel: "Community",
    title: "Community & Collaboration",
    href: "/community",
    tagline: "Parents connect. Children take part.",
    sections: [
      { id: 12, name: "Collab", href: "/collab", summary: "Parents and vetted experts, connected only through parents." },
      { id: 16, name: "Friends Circle", href: "/friends-circle", summary: "Meet, play and learn together." },
    ],
  },
  {
    id: "sports",
    roman: "VI",
    menuLabel: "Sports",
    title: "Sports",
    href: "/sports",
    tagline: "Updates, learning and training, kept exclusive.",
    sections: [{ id: 13, name: "Sports", href: "/sports", summary: "Sports updates, learning and training." }],
  },
  {
    id: "heroes",
    roman: "VII",
    menuLabel: "Heroes",
    title: "Heroes & Role Models",
    href: "/heroes",
    tagline: "Original stories of practice, health and fairness.",
    sections: [{ id: 14, name: "Heroes & Role Models", href: "/heroes", summary: "Original stories and our own cartoon hero." }],
  },
  {
    id: "health",
    roman: "VIII",
    menuLabel: "Health",
    title: "Health & Wellness",
    href: "/health",
    tagline: "Food, sleep, yoga, breathing and seasonal routines.",
    sections: [{ id: 15, name: "Healthy Habits", href: "/healthy-habits", summary: "General wellness education for the family." }],
  },
];

export const ALL_SECTIONS: SiteSection[] = CATEGORIES.flatMap((c) => c.sections).sort((a, b) => a.id - b.id);

export const PUBLIC_NAV = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Parents" },
  { href: "/kids", label: "Kids" },
  { href: "/cards", label: "Cards" },
  { href: "/stories", label: "Stories" },
] as const;

export const VALUES = ["Health", "Personal Development", "Sincerity", "Manners", "Creativity"] as const;
export type ValueKey = (typeof VALUES)[number];
