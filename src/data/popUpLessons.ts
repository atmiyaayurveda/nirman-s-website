export interface PopUpGlossaryChip {
  term: string;
  definition: string;
}

export interface PopUpPage {
  pageLabel: string;
  title: string;
  paragraphs: string[];
  highlightKeywords: string[];
  keyRule: string;
  glossary: PopUpGlossaryChip[];
  controlLabel?: string;
  controlOptions?: string[];
  quickCheck: {
    question: string;
    options: string[];
    answerIndex: number;
    feedback: string;
  };
}

export interface LabLessonPack {
  bookTitle: string;
  pages: PopUpPage[];
}

export const LAB_LESSON_PACKS: Record<string, LabLessonPack> = {
  "bridge-tower-lab": {
    bookTitle: "Beams & Columns",
    pages: [
      {
        pageLabel: "PAGE 1.1",
        title: "What carries weight across a gap?",
        paragraphs: [
          "A beam rests on two supports and carries weight across an open span.",
          "When you stack weight in the middle, the top of the beam squeezes in compression while the bottom stretches in tension.",
        ],
        highlightKeywords: ["compression", "tension", "span"],
        keyRule: "top squeezes (compression) -> bottom stretches (tension)",
        glossary: [
          { term: "Compression", definition: "A pushing force that squeezes material shorter." },
          { term: "Tension", definition: "A pulling force that stretches material longer." },
        ],
        controlLabel: "LOAD ON SPAN",
        controlOptions: ["Coins: 0", "Coins: 4", "Coins: 8"],
        quickCheck: {
          question: "Which part of a bending bridge beam stretches in tension?",
          options: ["The bottom edge", "Only the air above", "The stone piers"],
          answerIndex: 0,
          feedback: "Correct! As the beam sags downward, its bottom fibers stretch while top fibers compress.",
        },
      },
      {
        pageLabel: "PAGE 1.2",
        title: "Folds make paper strong",
        paragraphs: [
          "Pick a shape. It is the same piece of paper every time, only folded. Watch how far it sags.",
          "Fold the same sheet into a U-channel or roll it into a tube and it holds many more coins.",
          "Folding gives the beam depth: some paper sits high and some sits low, so it resists bending. Glued layers work the same way.",
        ],
        highlightKeywords: ["U-channel", "tube", "depth"],
        keyRule: "deeper beam -> much stronger",
        glossary: [
          { term: "Depth", definition: "Vertical height between the top and bottom edges of a beam." },
          { term: "Bending", definition: "Curving under a downward load across a gap." },
        ],
        controlLabel: "SHAPE",
        controlOptions: ["Flat", "U-channel", "Tube"],
        quickCheck: {
          question: "Why does a U-channel paper fold hold far more coins than a flat sheet?",
          options: ["It adds vertical beam depth", "It weighs twice as much", "Air pushes it upward"],
          answerIndex: 0,
          feedback: "Yes! Giving the same paper vertical depth separates compression and tension layers.",
        },
      },
      {
        pageLabel: "PAGE 1.3",
        title: "Triangles never wobble",
        paragraphs: [
          "Push gently on the corner of a loose four-sided square frame and it leans into a diamond.",
          "Add one diagonal bar to split the square into triangles and the frame locks rigid.",
        ],
        highlightKeywords: ["triangles", "diagonal", "rigid"],
        keyRule: "squares rack -> triangles lock firm",
        glossary: [
          { term: "Truss", definition: "A structural frame built out of connected triangles." },
          { term: "Diagonal", definition: "A slanted brace transferring load between corners." },
        ],
        controlLabel: "FRAME",
        controlOptions: ["Square", "Single Brace", "Full Truss"],
        quickCheck: {
          question: "Why are railway bridges made of triangles instead of open squares?",
          options: ["Triangles cannot deform without bending a side", "Triangles use less paint", "Squares cannot sit on stone"],
          answerIndex: 0,
          feedback: "Spot on! Every triangle keeps its shape unless a member physically breaks or stretches.",
        },
      },
      {
        pageLabel: "PAGE 1.4",
        title: "Shorter spans carry more",
        paragraphs: [
          "Place a support pier halfway under a long plank and the sagging drops dramatically.",
          "Halving the unsupported span cuts bending stiffness needs dramatically.",
        ],
        highlightKeywords: ["pier", "span"],
        keyRule: "half the span -> far less sag",
        glossary: [
          { term: "Pier", definition: "An upright column supporting a bridge span from below." },
        ],
        controlLabel: "CENTER PIER",
        controlOptions: ["No Pier", "Center Pier"],
        quickCheck: {
          question: "What happens when you add a sturdy pier under the center of a long beam?",
          options: ["Maximum sag drops sharply", "The beam becomes heavier and breaks", "Tension disappears everywhere"],
          answerIndex: 0,
          feedback: "Right! Shorter unsupported gaps cut bending stress across the span.",
        },
      },
      {
        pageLabel: "PAGE 1.5",
        title: "Wide bases keep towers steady",
        paragraphs: [
          "Tall towers tip when their center of gravity shifts outside their base footprint.",
          "Tapering a tower wider at the bottom lowers the center of mass and resists sideways wind.",
        ],
        highlightKeywords: ["base", "center of gravity"],
        keyRule: "wider base -> steadier tower",
        glossary: [
          { term: "Center of Gravity", definition: "The average balance point of an object's weight." },
        ],
        controlLabel: "TOWER BASE",
        controlOptions: ["Narrow Base", "Wide Tapered Base"],
        quickCheck: {
          question: "Why is a radio tower wider at ground level than at the top?",
          options: ["To lower its center of gravity and widen support", "To hold more flags", "To catch more rain"],
          answerIndex: 0,
          feedback: "Exactly right!",
        },
      },
      {
        pageLabel: "PAGE 1.6",
        title: "Arch & Railway Truss Finale",
        paragraphs: [
          "Stone arches curve weight outward into strong abutments instead of letting the middle sag.",
          "Switch to Lab mode anytime to test real vehicle loads across your truss span.",
        ],
        highlightKeywords: ["arch", "truss"],
        keyRule: "curves push outward -> trusses lock loads",
        glossary: [
          { term: "Abutment", definition: "Heavy end wall absorbing outward thrust from an arch." },
        ],
        controlLabel: "BRIDGE TYPE",
        controlOptions: ["Flat", "U-channel", "Full Truss"],
        quickCheck: {
          question: "Ready to enter the hands-on Structure Lab bench?",
          options: ["Yes, test loads in Lab mode", "Review Page 1.2 first"],
          answerIndex: 0,
          feedback: "Switch to Lab mode using the top-right toggle to test full bridge loads!",
        },
      },
    ],
  },
  "physics-lab": {
    bookTitle: "Forces & Motion",
    pages: [
      {
        pageLabel: "PAGE 1.1",
        title: "Force, mass & acceleration",
        paragraphs: [
          "The yellow arrow F is the same pull on the track cart.",
          "Add blocks to the cart and watch how its acceleration arrow shrinks and the trip takes longer.",
          "A force is a push or a pull. More mass means less acceleration for the exact same pull.",
        ],
        highlightKeywords: ["force", "mass", "acceleration"],
        keyRule: "a = F / m (same pull, more mass -> slower speedup)",
        glossary: [
          { term: "Force", definition: "A push or pull measured in Newtons (N)." },
          { term: "Mass", definition: "Amount of matter in an object (kg)." },
          { term: "Acceleration", definition: "Rate at which velocity changes over time." },
        ],
        controlLabel: "MASS ON THE CART",
        controlOptions: ["1 block", "2 blocks", "3 blocks"],
        quickCheck: {
          question: "If you double the blocks on the cart while keeping pull force F constant, what happens to acceleration?",
          options: ["It drops to half", "It doubles", "It stays identical"],
          answerIndex: 0,
          feedback: "Correct! By Newton's 2nd Law (a = F/m), doubling mass halves acceleration.",
        },
      },
      {
        pageLabel: "PAGE 1.2",
        title: "Gravity & Inclined Ramps",
        paragraphs: [
          "Tilting a ramp lets a controlled slice of gravity accelerate a cart downhill.",
          "Steeper ramp angles increase downhill acceleration toward free fall.",
        ],
        highlightKeywords: ["ramp", "gravity"],
        keyRule: "steeper angle -> faster downhill acceleration",
        glossary: [
          { term: "Slope", definition: "Angle of the track relative to the flat desk." },
        ],
        controlLabel: "RAMP TILT",
        controlOptions: ["15 deg", "30 deg", "45 deg"],
        quickCheck: {
          question: "Which ramp tilt makes the cart reach the finish flag quickest?",
          options: ["45 deg", "15 deg", "0 deg flat"],
          answerIndex: 0,
          feedback: "Yes! Greater tilt increases the downhill component of gravity.",
        },
      },
      {
        pageLabel: "PAGE 1.3",
        title: "Pendulum Period & String Length",
        paragraphs: [
          "Swing a heavy bob and a light bob on equal strings: they take the same time per swing.",
          "Lengthening the string slows the swing cleanly.",
        ],
        highlightKeywords: ["period", "string length"],
        keyRule: "longer string -> slower swing period",
        glossary: [
          { term: "Period", definition: "Time for one full back-and-forth swing." },
        ],
        controlLabel: "STRING LENGTH",
        controlOptions: ["Short (0.5m)", "Medium (1.0m)", "Long (1.8m)"],
        quickCheck: {
          question: "Does doubling the pendulum bob's mass double its swing period?",
          options: ["No, period depends on length and gravity", "Yes, always", "It stops swinging"],
          answerIndex: 0,
          feedback: "Correct! Mass cancels out in pendulum motion.",
        },
      },
    ],
  },
  "circuit-basics": {
    bookTitle: "Circuits & Ohm's Law",
    pages: [
      {
        pageLabel: "PAGE 1.1",
        title: "Complete loops carry current",
        paragraphs: [
          "Charge only flows when a closed copper path connects battery positive back to negative.",
          "Open the knife switch and current stops everywhere in that loop instantly.",
        ],
        highlightKeywords: ["closed loop", "switch", "current"],
        keyRule: "closed path -> bulb glows | open gap -> current 0 A",
        glossary: [
          { term: "Current (I)", definition: "Flow rate of electric charge measured in Amperes (A)." },
          { term: "Voltage (V)", definition: "Electrical push from the battery in Volts (V)." },
        ],
        controlLabel: "KNIFE SWITCH",
        controlOptions: ["Closed (ON)", "Open (OFF)"],
        quickCheck: {
          question: "Why does the bulb go dark the instant the switch opens?",
          options: ["The conducting loop is broken", "Battery ran empty", "Wires cooled down"],
          answerIndex: 0,
          feedback: "Exact! An open air gap stops electron flow around the loop.",
        },
      },
      {
        pageLabel: "PAGE 1.2",
        title: "Series vs Parallel Branches",
        paragraphs: [
          "In series, two bulbs share one path so unscrewing one turns both off.",
          "In parallel, each bulb connects straight across the battery so the second stays bright.",
        ],
        highlightKeywords: ["series", "parallel"],
        keyRule: "series shares one loop -> parallel gives independent branches",
        glossary: [
          { term: "Parallel", definition: "Side-by-side branches sharing equal battery voltage." },
        ],
        controlLabel: "WIRING MODE",
        controlOptions: ["Series", "Parallel"],
        quickCheck: {
          question: "Which wiring keeps house lights glowing if one bedroom bulb burns out?",
          options: ["Parallel", "Series", "Disconnected"],
          answerIndex: 0,
          feedback: "Right! Home lighting uses parallel branches.",
        },
      },
    ],
  },
};

export function getPopUpPack(slug: string, fallbackTitle: string): LabLessonPack {
  if (LAB_LESSON_PACKS[slug]) return LAB_LESSON_PACKS[slug];
  return {
    bookTitle: fallbackTitle,
    pages: [
      {
        pageLabel: "PAGE 1.1",
        title: `Exploring ${fallbackTitle}`,
        paragraphs: [
          `Observe the interactive 3D bench on the left. Drag to rotate around the model and scroll to inspect every angle.`,
          `Change the control below to test how ${fallbackTitle} responds step by step, then switch to Lab mode for full experiments.`,
        ],
        highlightKeywords: ["3D bench", "predict", "observe"],
        keyRule: "predict first -> test one change -> record what happens",
        glossary: [
          { term: "Variable", definition: "A single setting you adjust to observe cause and effect." },
          { term: "Model", definition: "A 3D representation helping visualize how real systems behave." },
        ],
        controlLabel: "BENCH PRESET",
        controlOptions: ["Preset A", "Preset B", "Preset C"],
        quickCheck: {
          question: `What is the best habit when testing ${fallbackTitle}?`,
          options: ["Change one variable at a time and observe", "Change everything randomly at once", "Skip observing results"],
          answerIndex: 0,
          feedback: "Yes! Changing one variable at a time reveals clear cause and effect.",
        },
      },
      {
        pageLabel: "PAGE 1.2",
        title: "Hands-On Investigation",
        paragraphs: [
          `Switch to Lab mode at the top right to run the full interactive bench, log trials, and earn Nirmaan stars.`,
        ],
        highlightKeywords: ["Lab mode", "stars"],
        keyRule: "curiosity + careful data -> mastery",
        glossary: [
          { term: "Observation", definition: "Honest measurement recorded directly from your test." },
        ],
        controlLabel: "VIEW ANGLE",
        controlOptions: ["Standard", "Inspect"],
        quickCheck: {
          question: "Ready to open the interactive Lab controls?",
          options: ["Yes, open Lab mode", "Stay on textbook page"],
          answerIndex: 0,
          feedback: "Click Lab in the top-right bar to run full experiments!",
        },
      },
    ],
  };
}
