export interface NirmaanSectionMeta {
  id: number;
  category: string;
  title: string;
  href: string;
  summary: string;
  highlight: string;
}

export const NIRMAAN_FLOWCHART_SECTIONS: NirmaanSectionMeta[] = [
  {
    id: 1,
    category: "I. Family & Planning",
    title: "Parent Account & Planner",
    href: "/dashboard",
    summary: "Daily, weekly, and monthly planner & tracker across all 5 stages, homework logs, reminders, and parent approvals.",
    highlight: "Built in full",
  },
  {
    id: 2,
    category: "II. Learning & Content",
    title: "Card Section",
    href: "/cards",
    summary: "Health, Inspirational, Educational, and Motivational playing-card decks (11, 15, 21, or 30 cards) with 1 to 3 free demo cards.",
    highlight: "Demo cards live",
  },
  {
    id: 3,
    category: "II. Learning & Content",
    title: "Learning Section & Playbooks",
    href: "/learning",
    summary: "Videos for daily routines, manners, and disciplines paired with 30 interactive Playbooks (210 chapters).",
    highlight: "30 Playbooks linked",
  },
  {
    id: 4,
    category: "III. Play & Engagement",
    title: "Games, Labs & Quiz",
    href: "/games",
    summary: "25 virtual labs, science sandboxes, and adventure games plus the 12-template custom Game Builder.",
    highlight: "25 playable + Builder",
  },
  {
    id: 8,
    category: "III. Play & Engagement",
    title: "Activities",
    href: "/activities",
    summary: "Six activity groups: Building & Making, Logic, Memory & Focus, Creativity, Health & Movement, and Values & Manners.",
    highlight: "Syncs to Planner",
  },
  {
    id: 11,
    category: "III. Play & Engagement",
    title: "Rewards & Achievements",
    href: "/rewards",
    summary: "Stars, daily streaks, badges, stage levels, and effort encouragement earned across planners, games, and playbooks.",
    highlight: "Live Star Ledger",
  },
  {
    id: 5,
    category: "IV. Reflection & Writing",
    title: "Journaling",
    href: "/journaling",
    summary: "Two reflection spaces side by side: Parents' Journal and Kids' Journal.",
    highlight: "Save entries locally",
  },
  {
    id: 6,
    category: "IV. Reflection & Writing",
    title: "Notes",
    href: "/notes",
    summary: "Shared pad where parents and children record ideas, reading lists, and science notes.",
    highlight: "Interactive Notes",
  },
  {
    id: 7,
    category: "V. Community & Collaboration",
    title: "Collab",
    href: "/collab",
    summary: "Collaboration between parents, health & wellness mentors, and educators supporting child growth.",
    highlight: "Sample directory",
  },
  {
    id: 9,
    category: "VI. Sports (Exclusive)",
    title: "Sports",
    href: "/sports",
    summary: "Dedicated sports training, physical literacy updates, and coach connection space.",
    highlight: "Training guides",
  },
  {
    id: 10,
    category: "VII. Heroes & Role Models",
    title: "Heroes & Role Models",
    href: "/heroes",
    summary: "Original Nirmaan value stories celebrating discipline, practice, health, sincerity, and sportsmanship.",
    highlight: "Original stories",
  },
];

export const STAGE_DESCRIPTIONS = [
  {
    stage: "Playgroup" as const,
    ages: "Ages 2 to 3",
    lead: "Parent-led",
    summary: "Large, calm picture routines, 3 gentle tasks at a time, and warm spoken praise.",
  },
  {
    stage: "Kindergarten" as const,
    ages: "Ages 3 to 4",
    lead: "Parent-guided",
    summary: "Morning, Daytime, and Evening picture tiles where the child taps and parent confirms.",
  },
  {
    stage: "Pre-primary" as const,
    ages: "Ages 4 to 6",
    lead: "Shared routine",
    summary: "Pictures paired with short words, simple checklists, and early phonics & nature tasks.",
  },
  {
    stage: "Primary" as const,
    ages: "Classes 1 to 5 (Ages 6 to 11)",
    lead: "Child-led with review",
    summary: "Daily, weekly, and monthly plans, homework records, goals, streaks, and activity sync.",
  },
  {
    stage: "Secondary" as const,
    ages: "Classes 6 to 10 (Ages 11 to 16)",
    lead: "Self-managed",
    summary: "Subject study plans, exam & revision schedules, Playbooks chapters, and goal tracking.",
  },
];

export const CARD_DECKS = [
  {
    id: "health-deck",
    title: "Daily Health & Habit Cards",
    category: "Health",
    setSizes: [11, 15, 21, 30],
    summary: "Playing-card sized illustrated prompts for hydration, posture, sleep, and outdoor play.",
    demoCards: [
      { number: 1, heading: "Morning Stretch", body: "Reach tall toward the ceiling for 10 slow breaths right after waking up." },
      { number: 2, heading: "Rainbow Plate", body: "Include at least three natural colors of fruits or vegetables in today's meals." },
      { number: 3, heading: "Screen Break 20-20", body: "Every 20 minutes of study, look 20 feet away out a window for 20 seconds." },
    ],
  },
  {
    id: "values-deck",
    title: "Sincerity & Manners Cards",
    category: "Value Education",
    setSizes: [11, 15, 21],
    summary: "Gentle conversation starters for honesty, gratitude, sharing, and respectful listening.",
    demoCards: [
      { number: 1, heading: "Thank You Note", body: "Notice one silent task someone did for your family today and thank them clearly." },
      { number: 2, heading: "Truth First", body: "Admitting a small mistake right away builds lasting trust faster than hiding it." },
    ],
  },
  {
    id: "science-deck",
    title: "Curiosity & STEM Flash Cards",
    category: "Educational",
    setSizes: [15, 21, 30],
    summary: "Quick science sparks tied directly to Nirmaan's virtual labs and Playbooks.",
    demoCards: [
      { number: 1, heading: "Why Triangles Hold Bridges", body: "A triangle cannot change shape without bending a side, making trusses strong." },
      { number: 2, heading: "Why Parallel Bulbs Stay Bright", body: "Each parallel path connects straight across the battery voltage." },
      { number: 3, heading: "Conservation of Mass", body: "In a sealed reaction, atoms rearrange without disappearing." },
    ],
  },
  {
    id: "inspire-deck",
    title: "Calm Focus & Motivation Cards",
    category: "Motivational",
    setSizes: [11, 21],
    summary: "Steady encouragement cards for exam weeks, music practice, or sports training.",
    demoCards: [
      { number: 1, heading: "One Clean Step", body: "Big chapters feel lighter when you finish the first 10 minutes honestly." },
      { number: 2, heading: "Mistakes Are Data", body: "Every wrong experiment tells you exactly what to adjust next." },
    ],
  },
];

export const ACTIVITY_GROUPS = [
  {
    group: "Building & Making",
    items: [
      { id: "act-bridge", title: "Paper & Lego Bridge Load Challenge", level: "Easy", duration: "20 min", stars: 15, desc: "Fold or build a span between two books and test how many coins it holds, then test truss triangles in Structure Lab." },
      { id: "act-origami", title: "Origami Crane & Paper Plane", level: "Medium", duration: "15 min", stars: 10, desc: "Practice neat folding symmetry and measure gliding distance across the room." },
    ],
  },
  {
    group: "Logic & Problem Solving",
    items: [
      { id: "act-rubik", title: "Rubik's Cube First Cross & Layer", level: "Medium", duration: "25 min", stars: 15, desc: "Solve the white daisy and match side center colors step by step." },
      { id: "act-sudoku", title: "Kids 4x4 & 6x6 Logic Sudoku", level: "Easy", duration: "15 min", stars: 10, desc: "Check rows, columns, and boxes carefully without guessing." },
    ],
  },
  {
    group: "Memory & Focus",
    items: [
      { id: "act-missing", title: "Tray Observation: What Changed?", level: "Easy", duration: "10 min", stars: 10, desc: "Look at 8 household objects for 20 seconds, close eyes, and spot which 2 moved." },
      { id: "act-pattern", title: "Sequence Pattern Completion", level: "Easy", duration: "10 min", stars: 10, desc: "Continue visual rhythm patterns using household buttons or blocks." },
    ],
  },
  {
    group: "Creativity",
    items: [
      { id: "act-recycle", title: "Recycled Cardboard Organizer Craft", level: "Medium", duration: "30 min", stars: 15, desc: "Turn a cereal box into a labeled desk pen and ruler holder." },
      { id: "act-story", title: "Three-Picture Story Builder", level: "Easy", duration: "15 min", stars: 10, desc: "Draw three simple panels showing a problem, a kind helper, and a happy ending." },
    ],
  },
  {
    group: "Health & Movement",
    items: [
      { id: "act-yoga", title: "Tree Pose & Sun Salutation Stretch", level: "Easy", duration: "10 min", stars: 10, desc: "Hold balance calmly for 5 slow breaths on each foot." },
      { id: "act-plate", title: "Healthy Plate Sorting Challenge", level: "Easy", duration: "10 min", stars: 10, desc: "Plan half a plate of vegetables and fruits alongside grains and protein." },
    ],
  },
  {
    group: "Values & Manners",
    items: [
      { id: "act-kind", title: "Daily Kindness Mission at Home", level: "Easy", duration: "10 min", stars: 15, desc: "Do one helpful chore silently (fill water bottles, fold laundry) without waiting to be asked." },
      { id: "act-greet", title: "Polite Greetings & Turn-Taking Roleplay", level: "Easy", duration: "10 min", stars: 10, desc: "Practice warm eye contact, saying please/thank you, and waiting patiently in games." },
    ],
  },
];
