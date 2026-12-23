export interface PopUpCutoutSpec {
  id: string;
  shape:
    | "tree"
    | "elephant"
    | "hello"
    | "sun"
    | "cloud"
    | "bridge"
    | "sunflower"
    | "blossom"
    | "rocket"
    | "planet"
    | "castle"
    | "hills";
  x: number;
  z: number;
  height: number;
  width: number;
  color: string;
  accentColor: string;
  label?: string;
}

export interface BookSpread {
  id: string;
  spreadNumber: number;
  chapterLabel: string;
  title: string;
  words: string[];
  actionType: "explore" | "cards" | "coloring" | "newsletter";
  actionLabel: string;
  actionHref?: string;
  pageTint: string;
  cutouts: PopUpCutoutSpec[];
}

export const POPUP_BOOK_META = {
  title: "Nirmaan's Pop-Up Meadow",
  subtitle: "An interactive picture book · Ages 3 to 16",
  authorLine: "Playgroup to 10th Standard · Nirmaan Studio",
  backCoverNote: "Published with care for curious families. Re-open Spread 1 or explore any learning lab below.",
  footerLinks: [
    { label: "Play 25 Labs & Games", href: "/games" },
    { label: "30 Playbooks", href: "/playbooks" },
    { label: "Family Planner", href: "/dashboard" },
    { label: "Card Decks", href: "/cards" },
  ],
};

export const POPUP_BOOK_SPREADS: BookSpread[] = [
  {
    id: "spread-1",
    spreadNumber: 1,
    chapterLabel: "SPREAD I · THE MEADOW",
    title: "Say hello to Nirmaan",
    words: [
      "Every curious day starts with one brave question: what will we build, test, or notice together?",
      "As the pages settle on the mossy stump, paper hills, oaks, and friends rise up to greet young explorers.",
    ],
    actionType: "explore",
    actionLabel: "Explore 25 Labs & Games",
    actionHref: "/games",
    pageTint: "#ecfccb",
    cutouts: [
      { id: "c1-hills", shape: "hills", x: 0.05, z: -0.95, height: 1.0, width: 2.0, color: "#4d7c0f", accentColor: "#84cc16" },
      { id: "c1-tree", shape: "tree", x: -0.52, z: -0.35, height: 1.45, width: 1.05, color: "#15803d", accentColor: "#78350f" },
      { id: "c1-cloud", shape: "cloud", x: 0.05, z: -0.55, height: 1.75, width: 0.9, color: "#ffffff", accentColor: "#bae6fd" },
      { id: "c1-sun", shape: "sun", x: 0.65, z: -0.45, height: 1.7, width: 0.75, color: "#facc15", accentColor: "#ea580c" },
      { id: "c1-hello", shape: "hello", x: 0.12, z: -0.05, height: 0.72, width: 1.45, color: "#f5b700", accentColor: "#001f3f", label: "HELLO!" },
      { id: "c1-ele", shape: "elephant", x: -0.35, z: 0.55, height: 0.95, width: 0.85, color: "#f59e0b", accentColor: "#001f3f" },
    ],
  },
  {
    id: "spread-2",
    spreadNumber: 2,
    chapterLabel: "SPREAD II · VALUES & CRAFT",
    title: "Build strong bridges",
    words: [
      "A truss bridge and a thoughtful mind grow the same way: one honest fold, patience, and care for friends nearby.",
      "Open our printable Health, Sincerity, and STEM Card Decks around the family table.",
    ],
    actionType: "cards",
    actionLabel: "Open Nirmaan Card Decks",
    actionHref: "/cards",
    pageTint: "#fef3c7",
    cutouts: [
      { id: "c2-hills", shape: "hills", x: 0.0, z: -0.9, height: 0.9, width: 1.95, color: "#15803d", accentColor: "#a3e635" },
      { id: "c2-bridge", shape: "bridge", x: 0.05, z: -0.1, height: 1.05, width: 1.85, color: "#001f3f", accentColor: "#f5b700" },
      { id: "c2-sun", shape: "sunflower", x: -0.68, z: 0.48, height: 1.05, width: 0.65, color: "#f5b700", accentColor: "#15803d" },
      { id: "c2-ele", shape: "elephant", x: 0.58, z: 0.48, height: 0.92, width: 0.82, color: "#64748b", accentColor: "#f5b700" },
    ],
  },
  {
    id: "spread-3",
    spreadNumber: 3,
    chapterLabel: "SPREAD III · COLOUR & GROW",
    title: "Plant beneath the blossoms",
    words: [
      "Learning deepens when hands get busy. Fold paper beams, tend a sunny garden, or download a calm meadow colouring sheet.",
      "Every finished page adds stars straight into your family Planner.",
    ],
    actionType: "coloring",
    actionLabel: "Download Colouring Page (SVG)",
    pageTint: "#fce7f3",
    cutouts: [
      { id: "c3-blossom", shape: "blossom", x: 0.15, z: -0.35, height: 1.65, width: 1.55, color: "#f472b6", accentColor: "#78350f" },
      { id: "c3-sunflower", shape: "sunflower", x: -0.62, z: 0.35, height: 1.15, width: 0.72, color: "#facc15", accentColor: "#15803d" },
      { id: "c3-ele", shape: "elephant", x: 0.48, z: 0.45, height: 0.95, width: 0.82, color: "#fb923c", accentColor: "#001f3f" },
    ],
  },
  {
    id: "spread-4",
    spreadNumber: 4,
    chapterLabel: "SPREAD IV · STORIES & MAIL",
    title: "Launch to new worlds",
    words: [
      "From Playbooks for secondary learners to picture routines for playgroup, every stage shares one warm home.",
      "Leave your email on this page whenever you would like new 3D labs and spreads sent to your inbox.",
    ],
    actionType: "newsletter",
    actionLabel: "Join Meadow Updates",
    pageTint: "#e0f2fe",
    cutouts: [
      { id: "c4-planet", shape: "planet", x: -0.45, z: -0.65, height: 1.45, width: 1.1, color: "#38bdf8", accentColor: "#f5b700" },
      { id: "c4-castle", shape: "castle", x: 0.35, z: -0.2, height: 1.35, width: 1.35, color: "#001f3f", accentColor: "#f5b700" },
      { id: "c4-rocket", shape: "rocket", x: -0.42, z: 0.32, height: 1.35, width: 0.72, color: "#ef4444", accentColor: "#f5b700" },
    ],
  },
];

export function downloadColoringSheet() {
  if (typeof window === "undefined") return;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <rect width="800" height="600" fill="#ffffff" stroke="#001f3f" stroke-width="6"/>
  <text x="400" y="55" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#001f3f">Nirmaan's Pop-Up Meadow Colouring Page</text>
  <circle cx="670" cy="120" r="46" fill="none" stroke="#001f3f" stroke-width="4"/>
  <path d="M40,460 Q220,370 420,440 T760,420" fill="none" stroke="#001f3f" stroke-width="4"/>
  <rect x="140" y="330" width="46" height="120" fill="none" stroke="#001f3f" stroke-width="4"/>
  <circle cx="163" cy="275" r="70" fill="none" stroke="#001f3f" stroke-width="4"/>
  <ellipse cx="420" cy="360" rx="85" ry="68" fill="none" stroke="#001f3f" stroke-width="4"/>
  <circle cx="345" cy="325" r="42" fill="none" stroke="#001f3f" stroke-width="4"/>
  <path d="M310,335 Q275,370 295,410" fill="none" stroke="#001f3f" stroke-width="4"/>
  <circle cx="365" cy="312" r="5" fill="#001f3f"/>
  <polygon points="420,320 428,338 446,340 432,352 436,370 420,360 404,370 408,352 394,340 412,338" fill="none" stroke="#001f3f" stroke-width="3"/>
  <text x="400" y="545" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#001f3f">Colour the meadow, friendly elephant, tree, and sun at home!</text>
</svg>`;
  const blob = new Blob([svg], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "nirmaan-meadow-coloring-page.svg";
  a.click();
  URL.revokeObjectURL(url);
}
