export interface DiyGuide {
  id: number;
  slug: string;
  title: string;
  focus: string;
  duration: string;
  summary: string;
  steps: string[];
  promptTemplate: string;
}

export const DIY_GUIDES: DiyGuide[] = [
  {
    id: 1,
    slug: "textbook-diagram-to-3d-exploded-view-with-ai",
    title: "Textbook Diagram to 3D Exploded View",
    focus: "Science & Anatomy",
    duration: "25 mins",
    summary: "Turn a flat 2D textbook diagram into an interactive layered breakdown with clickable part explanations.",
    steps: [
      "Identify the 5 to 8 core components shown in the flat textbook diagram.",
      "Ask an AI assistant to output structured JSON containing part name, function, layer depth, and child-friendly summary.",
      "Render each layer with an expand/collapse slider so learners inspect how parts fit together.",
      "Add a 3-question check asking learners to point to the right layer.",
    ],
    promptTemplate: "Convert this textbook diagram of [TOPIC] into 6 labeled layers. For each layer, write: 1) name, 2) visual shape, 3) plain-language role for age [AGE], 4) one check question.",
  },
  {
    id: 2,
    slug: "pop-up-3d-textbook-with-ai",
    title: "Pop-Up Interactive Textbook Page",
    focus: "Interactive Reading",
    duration: "20 mins",
    summary: "Build a pop-up reference page paired with spoken narration and captions for hands-on science labs.",
    steps: [
      "Keep the main concept under 120 words and split definitions into tappable glossary cards.",
      "Include one live parameter slider directly beside the paragraph so theory connects to motion.",
      "Wire browser SpeechSynthesis so learners can hear each paragraph read aloud.",
    ],
    promptTemplate: "Write a 100-word interactive textbook popup on [CONCEPT] for ages 11-14. Include 3 glossary terms and 1 experiment prediction question.",
  },
  {
    id: 3,
    slug: "make-a-learning-game-with-ai-art",
    title: "Make a Learning Game with Illustrated Assets",
    focus: "First Skills & Nature",
    duration: "30 mins",
    summary: "Plan visual game states, reward tokens, and gentle failure feedback for younger learners.",
    steps: [
      "Pick one core mechanic (sorting, counting, or matching) with zero timer pressure for ages 4 to 7.",
      "Prepare clean illustrations or SVG shapes with clear foreground contrast.",
      "Always pair wrong choices with a helpful visual hint rather than a harsh penalty.",
    ],
    promptTemplate: "Design a 5-round sorting game on [TOPIC] for age [AGE]. List 10 items, 2 clear category bins, and a gentle 1-sentence hint per item.",
  },
  {
    id: 4,
    slug: "turn-phonics-lessons-into-games-with-ai",
    title: "Turn Phonics Lessons into Word Games",
    focus: "Early Reading (Ages 4 to 7)",
    duration: "20 mins",
    summary: "Convert CVC and 4-letter phonics word lists into errand missions and conveyor word builders.",
    steps: [
      "Group target words into everyday community settings (Bakery, Post Office, Garden).",
      "Present letter tiles in scrambled order with 1 extra distractor letter.",
      "Speak each phoneme and the completed word aloud when tiles lock into place.",
    ],
    promptTemplate: "Create a 5-day phonics errand map for CVC words ending in -at, -un, and -op. Give each day a town shop, 3 target words, and a polite greeting.",
  },
  {
    id: 5,
    slug: "virtual-field-trip-360-geography-lesson",
    title: "360-Degree Virtual Field Trip Lesson",
    focus: "Geography & Heritage",
    duration: "35 mins",
    summary: "Combine panoramic viewpoints, elevation readouts, and cultural exploration quests.",
    steps: [
      "Select 3 to 4 notable landmarks within one geographic site.",
      "Add clickable hotspot pins explaining climate, architecture, and daily life.",
      "End with an explorer logbook quiz summarizing key observations.",
    ],
    promptTemplate: "Outline a 4-stop virtual field trip to [LOCATION] for students aged 9-14. For each stop, include geographic coordinates, one architectural fact, and one observation task.",
  },
  {
    id: 6,
    slug: "turn-a-history-lesson-into-a-story-game-with-ai",
    title: "History Lesson to Branching Story Game",
    focus: "History & Values",
    duration: "30 mins",
    summary: "Transform historical timelines into decision quests focused on leadership, trade, and ethics.",
    steps: [
      "Anchor the story in a verifiable historical date, city, and dilemma.",
      "Offer 2 or 3 thoughtful choices per scene showing realistic trade-offs.",
      "Highlight the character value (fairness, curiosity, courage) learned from each outcome.",
    ],
    promptTemplate: "Turn the historical topic [TOPIC] into a 4-scene branching story game. Each scene needs historical context, 2 choices, and a brief factual outcome.",
  },
  {
    id: 7,
    slug: "textbook-diagram-to-tap-to-explore-3d-lab-with-ai",
    title: "Diagram to Tap-to-Explore Virtual Lab",
    focus: "STEM Labs",
    duration: "35 mins",
    summary: "Turn static lab apparatus drawings into interactive benches where clicking parts performs actions.",
    steps: [
      "Map interactive controls: power switch, meter probe, valve, or slider.",
      "Update live readouts (voltage, pH, temperature) deterministically from physical formulas.",
      "Include an observation table that records runs for comparison.",
    ],
    promptTemplate: "Convert a lab setup for [EXPERIMENT] into interactive controls, input ranges, output formulas, and a 4-row student observation table.",
  },
  {
    id: 8,
    slug: "turn-a-training-module-into-a-3d-simulation-with-ai",
    title: "Training Module to Interactive Simulation",
    focus: "Safety & Practical Skills",
    duration: "40 mins",
    summary: "Replace passive slide decks with decision-driven safety checks and hands-on scenarios.",
    steps: [
      "Extract the 5 highest-risk mistakes learners make in real situations.",
      "Build safe sandbox rules where learners test choices and observe immediate consequences.",
      "Add a final diagnostic inspection checklist.",
    ],
    promptTemplate: "Convert these safety rules for [TOPIC] into 5 interactive troubleshooting scenarios with immediate feedback.",
  },
  {
    id: 9,
    slug: "build-a-sandbox-game-for-any-subject-with-ai",
    title: "Build an Open Sandbox for Any Subject",
    focus: "Inquiry Learning",
    duration: "45 mins",
    summary: "Combine worked examples, open variables, and structured missions in one reusable sandbox.",
    steps: [
      "Expose 3 to 5 meaningful variables learners can adjust freely.",
      "Add 3 worked presets so beginners are never stuck staring at a blank canvas.",
      "Layer 5 progressive challenge goals on top of the same sandbox engine.",
    ],
    promptTemplate: "Design a subject sandbox for [SUBJECT]. Define 4 adjustable variables, 3 worked presets, and 5 challenge goals.",
  },
  {
    id: 10,
    slug: "turn-a-medical-training-pdf-into-a-3d-simulation-with-ai",
    title: "Training PDF to Structured Case Simulation",
    focus: "Health & Applied Science",
    duration: "45 mins",
    summary: "Convert procedural PDFs into step-ordered case simulations with verification gates.",
    steps: [
      "Break PDF procedures into ordered steps with clear pass/fail safety criteria.",
      "Prompt the learner to choose the next instrument or action at each decision gate.",
      "Generate an end-of-case reflection report.",
    ],
    promptTemplate: "Extract a 6-step case simulation from this procedure text on [TOPIC], listing required checks, common mistakes, and pass criteria.",
  },
];

export interface TopicHub {
  slug: string;
  title: string;
  audience: string;
  summary: string;
  gameSlugs: string[];
  extraIdeas?: { title: string; detail: string }[];
}

export const TOPIC_HUBS: TopicHub[] = [
  {
    slug: "middle-school-science",
    title: "Middle School Science Games & Labs",
    audience: "Classes 6 to 8 (Ages 11 to 14)",
    summary: "Hands-on physics, chemistry, biology, and ecosystem simulations built for inquiry learning.",
    gameSlugs: ["physics-lab", "biology-workshop", "chemlab", "cell-sandbox", "human-body-sandbox", "genetics-evolution-sandbox", "geometry-sandbox", "ecosystem-sandbox", "waves-sandbox"],
  },
  {
    slug: "elementary-science",
    title: "Elementary Science Games",
    audience: "Classes 1 to 5 (Ages 6 to 10)",
    summary: "Gentle predict-test-explain labs covering magnets, plants, dinosaurs, and simple circuits.",
    gameSlugs: ["magnet-lab", "circuit-basics", "dino-safari", "little-gardener", "electrical-engineer"],
  },
  {
    slug: "physics-and-electricity",
    title: "Physics & Electricity Games",
    audience: "Ages 10 to 16",
    summary: "Test waves, heat, optics lasers, mechanics cannons, circuits, and electromagnets.",
    gameSlugs: ["physics-lab", "circuit-basics", "circuit-sandbox", "magnet-lab", "light-sandbox", "mechanics-sandbox", "waves-sandbox", "heat-sandbox"],
  },
  {
    slug: "chemistry",
    title: "Chemistry Labs & Sandboxes",
    audience: "Ages 12 to 16",
    summary: "Explore acids, bases, pH indicators, temperature, and balanced reactions safely.",
    gameSlugs: ["chemlab", "chemistry-sandbox"],
  },
  {
    slug: "stem-and-engineering",
    title: "STEM & Engineering Labs",
    audience: "Ages 8 to 16",
    summary: "Design truss bridges, wire home circuits, build 6 robots, and program when-do robot rules.",
    gameSlugs: ["bridge-tower-lab", "robot-workshop", "robot-sandbox", "electrical-engineer"],
  },
  {
    slug: "history-and-geography",
    title: "History & Geography Adventures",
    audience: "Ages 8 to 15",
    summary: "Travel to ancient Alexandria, cross the Silk Road around 100 BCE, and survey Machu Picchu.",
    gameSlugs: ["cleopatra", "silk-road", "machu-picchu"],
  },
  {
    slug: "reading-and-math-ages-4-7",
    title: "Reading & Math for Ages 4 to 7",
    audience: "Playgroup, Kindergarten & Pre-primary",
    summary: "Phonics town errands, kitchen counting sums, and daily gardening routines.",
    gameSlugs: ["letterville", "sum-things-cooking", "little-gardener", "dino-safari"],
  },
  {
    slug: "homeschool",
    title: "Homeschool Curriculum Hub",
    audience: "Families & Multi-Age Parents",
    summary: "Combine Nirmaan's multi-child Planner & Tracker with 28 free games and labs and 30 Playbooks.",
    gameSlugs: ["physics-lab", "circuit-basics", "letterville", "sum-things-cooking", "cleopatra"],
  },
  {
    slug: "classroom",
    title: "Classroom Class-Link Workflow",
    audience: "Teachers & Schools",
    summary: "Create a custom lesson game in the Builder or pick a Playbook chapter and share one link so students play without creating accounts.",
    gameSlugs: ["bridge-tower-lab", "robot-sandbox", "waves-sandbox", "ecosystem-sandbox"],
  },
  {
    slug: "science-fair-project-ideas",
    title: "Science Fair Project Ideas (14 Projects)",
    audience: "Classes 4 to 10",
    summary: "Test your hypothesis in a virtual sandbox first, gather clean tables, and build your real board with confidence.",
    gameSlugs: ["bridge-tower-lab", "heat-sandbox", "light-sandbox", "circuit-basics", "ecosystem-sandbox", "magnet-lab"],
    extraIdeas: [
      { title: "1. Corrugated Paper vs Truss Bridge Load", detail: "Compare paper fold geometry against triangular truss spans in Structure Lab." },
      { title: "2. Best Household Thermal Insulator", detail: "Test ice melt time across foil, cotton, foam, and air gaps in Heat Sandbox." },
      { title: "3. Electromagnet Coil Turns vs Lifting Power", detail: "Count steel bolts lifted with 10, 20, and 40 wire turns in Magnet Lab." },
      { title: "4. Series vs Parallel Battery Drain & Brightness", detail: "Measure voltage and brightness across two wiring layouts in Circuit Basics." },
      { title: "5. Optimal Launch Angle on Sloped Terrain", detail: "Test 30, 45, and 60 degree trajectories in Mechanics Sandbox." },
      { title: "6. Prism Angle & Color Dispersion Spread", detail: "Map refracted angles across different prism materials in Light Sandbox." },
      { title: "7. Glass Resonance Pitch vs Water Level", detail: "Measure frequency shift as water height increases in Waves Sandbox." },
      { title: "8. Salinity Effect on Plant vs Animal Cells", detail: "Observe osmosis swelling and shrinking in Cell Sandbox." },
      { title: "9. Predator-Prey Island Carrying Capacity", detail: "Graph 30-season rabbit and fox cycles in Ecosystem Sandbox." },
      { title: "10. Kitchen Acids & Bases Natural pH Scale", detail: "Rank vinegar, lemon, baking soda, and soap in Starter Chemistry Lab." },
      { title: "11. Dissolved Oxygen & Plant Photosynthesis Rate", detail: "Track bubble counts across light distances in Biology Workshop." },
      { title: "12. Line-Follower Robot Rule Tuning", detail: "Compare single-sensor vs dual-sensor loop stability in Robot Sandbox." },
      { title: "13. Inca Terrace Stone Drainage Angle", detail: "Model hillside water retention based on Machu Picchu layers." },
      { title: "14. Gravity Effect on Rover Stopping Distance", detail: "Test identical motor commands on Earth, Mars, and Moon in Robot Sandbox." },
    ],
  },
  {
    slug: "stem-challenges",
    title: "No-Prep STEM Challenges (12 Challenges)",
    audience: "Ages 7 to 16",
    summary: "Quick 15-minute predict-and-build challenges ready for home evenings or classroom warmups.",
    gameSlugs: ["bridge-tower-lab", "robot-sandbox", "light-sandbox", "mechanics-sandbox", "circuit-sandbox"],
    extraIdeas: [
      { title: "1. Bridge Under 120g Load", detail: "Keep beam deflection green while carrying maximum truck load." },
      { title: "2. Two-Mirror Laser Bounce", detail: "Hit the target beacon using exactly two angled mirrors." },
      { title: "3. Three-Bulb Single-Switch Room", detail: "Wire three parallel lamps so no bulb dims." },
      { title: "4. Zero-Collision Maze Rover", detail: "Program a distance sensor rule to navigate 3 turns." },
      { title: "5. Keep the Ice Solid Challenge", detail: "Pick the lowest thermal conductivity setup for 30 seconds." },
      { title: "6. Pirate Cannon 1-Shot Bullseye", detail: "Calculate angle and speed to strike the floating target." },
      { title: "7. Scrapyard Magnet Crane", detail: "Lift all steel pieces using the fewest battery cells." },
      { title: "8. Balanced 30-Season Island", detail: "Prevent both grass depletion and predator starvation." },
      { title: "9. Neutral pH 7.0 Target", detail: "Balance acid and base drops to reach exact green neutral pH." },
      { title: "10. 15A Kitchen Breaker Check", detail: "Run fan, lamp, and toaster safely without overload." },
      { title: "11. Acoustic Pitch Match", detail: "Tune speaker frequency in Hz to match the target wave." },
      { title: "12. Moon Gravity Rover Jump", detail: "Adjust speed in Moon gravity without overshooting the pad." },
    ],
  },
];

export interface B2BGuide {
  slug: string;
  title: string;
  summary: string;
  keyPoints: string[];
}

export const B2B_SERVICE_GUIDES: B2BGuide[] = [
  {
    slug: "custom-educational-game-cost",
    title: "What Custom Educational Games Cost",
    summary: "Scope factors affecting budgets starting around $2,000 for serious games, labs, and LMS modules.",
    keyPoints: [
      "Single interactive quiz or template adaptation: faster turnaround, lower asset overhead.",
      "Custom 3D virtual lab or physics simulation: requires math model verification, accessibility, and report exports.",
      "SCORM 1.2 / 2004 / xAPI packaging adds completion tracking and score passback to your LMS.",
    ],
  },
  {
    slug: "serious-games-vs-gamification",
    title: "Serious Games vs Gamification",
    summary: "When to build an actual simulation vs adding points, badges, and streaks around existing lessons.",
    keyPoints: [
      "Gamification layers streaks, stars, and progress milestones over existing practice tasks.",
      "Serious games let learners test real cause-and-effect mechanics (circuits, budgets, safety decisions) inside the activity itself.",
      "Nirmaan combines both: values-driven streaks in the Planner plus playable labs in Games & Playbooks.",
    ],
  },
  {
    slug: "scorm-simulation-vs-video-training",
    title: "Interactive Simulation vs Video Training",
    summary: "Why active decision simulations help retention compared to passive slide-and-video courses.",
    keyPoints: [
      "Passive video checks attendance; interactive simulations test decision-making under realistic rules.",
      "Learners can repeat scenarios safely without wasting physical lab consumables.",
      "Telemetry records both final score and step-by-step mastery.",
    ],
  },
  {
    slug: "gamified-training-for-your-lms",
    title: "Gamified Training for Your LMS",
    summary: "Integrating HTML5 interactive modules cleanly inside Moodle, Canvas, TalentLMS, or custom portals.",
    keyPoints: [
      "Responsive web packages run directly in desktop and tablet browsers with no plugins.",
      "Supports student class-link mode or authenticated LMS completion reporting.",
    ],
  },
  {
    slug: "articulate-storyline-gamification",
    title: "Extending Storyline with Custom HTML5 Games",
    summary: "Embedding interactive simulations via Web Objects when slide triggers reach their limit.",
    keyPoints: [
      "Embed custom canvas labs or builders as Storyline Web Objects.",
      "Pass completion variables back to the slide timeline cleanly.",
    ],
  },
  {
    slug: "articulate-storyline-game-examples",
    title: "Interactive Game Examples Beyond Slide Quizzes",
    summary: "Examples of conveyor sorting, circuit diagnostics, and branching scenarios.",
    keyPoints: [
      "Sorting Station for compliance or waste classification.",
      "Circuit or Equipment Fix-It bench for hands-on technician onboarding.",
    ],
  },
  {
    slug: "training-simulations",
    title: "Custom Training Simulations",
    summary: "Safe virtual practice for laboratory procedures, safety inspections, and equipment operation.",
    keyPoints: [
      "Step-gated safety checks before advancing.",
      "Printable completion summaries for instructors.",
    ],
  },
  {
    slug: "what-is-a-scorm-file",
    title: "What Is a SCORM Package?",
    summary: "Plain-language guide to SCORM 1.2, SCORM 2004, and xAPI zip bundles for LMS tracking.",
    keyPoints: [
      "A SCORM package is a standardized ZIP file containing HTML/JS content and an imsmanifest.xml descriptor.",
      "It tells your LMS who started, how long they practiced, and whether they passed.",
    ],
  },
];

export const COMPARE_PAGES: Record<
  string,
  {
    slug: string;
    title: string;
    competitorName: string;
    subtitle: string;
    rows: { feature: string; nirmaanL2p: string; other: string }[];
    takeaway: string;
  }
> = {
  "phet-alternative": {
    slug: "phet-alternative",
    title: "PhET Alternative: Guided Labs, Sandboxes & Student Missions",
    competitorName: "Traditional PhET Sims",
    subtitle: "Compare open physics simulations with Nirmaan + Lesson2Play's guided labs, 30 Playbooks, and family planner integration.",
    rows: [
      { feature: "Open Physics & Chemistry Sandboxes", nirmaanL2p: "Waves, Heat, Light, Mechanics, Circuits, Magnets, Chemistry, Cell, Ecosystem, Robot", other: "Large library of standalone math & science applets" },
      { feature: "Guided Step-by-Step Labs & Reports", nirmaanL2p: "Built-in step checklist, live table, and printable report", other: "Requires separate teacher worksheet PDFs" },
      { feature: "Structured 30-Book Curriculum", nirmaanL2p: "30 Playbooks (210 chapters) with 8-step Hook-to-Review flow", other: "No built-in textbook curriculum" },
      { feature: "Custom Teacher Game Builder", nirmaanL2p: "12 templates with instant shareable student link", other: "Not included" },
      { feature: "Parent Multi-Child Routine & Values", nirmaanL2p: "Full 5-stage Planner & Tracker for ages 2 to 16", other: "Not included" },
    ],
    takeaway: "Use open simulations when exploring solo, and use Nirmaan + Lesson2Play when you want structured chapters, guided lab reports, custom games, and family planning in one place.",
  },
  "labster-alternative": {
    slug: "labster-alternative",
    title: "Labster Alternative for Schools, Homeschools & Grades 6 to 10",
    competitorName: "Heavy Enterprise Lab Suites",
    subtitle: "Fast-loading browser labs, age-appropriate stages, and free entry access without heavy workstation requirements.",
    rows: [
      { feature: "Target Audience", nirmaanL2p: "Playgroup to 10th Standard (dedicated 6-10 Playbooks & Labs)", other: "Mostly high school AP & university courses" },
      { feature: "Device Weight & Load Speed", nirmaanL2p: "Lightweight web labs & sandboxes running smoothly on Chromebooks & tablets", other: "Large WebGL downloads requiring strong GPUs" },
      { feature: "DIY Teacher Game Builder", nirmaanL2p: "12 templates included for quick revision games", other: "Locked to catalog modules" },
      { feature: "Family & Homeschool Pricing", nirmaanL2p: "25 free web labs + transparent reference passes", other: "Institutional enterprise quotes" },
    ],
    takeaway: "Built for fast classroom and home devices with zero student account friction and stage-adapted guidance from primary through 10th standard.",
  },
};
