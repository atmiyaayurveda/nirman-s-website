export interface BuilderTemplate {
  id: string;
  title: string;
  tier: "Premium" | "Standard";
  mechanic: string;
  interactionLabel: string;
  description: string;
  ages: string;
  sampleQuestions: {
    id: string;
    prompt: string;
    answer: string;
    options: string[];
    hint: string;
  }[];
}

export const MASCOT_REACTIONS = [
  { id: "asks", label: "Asks", line: "Let us read the clue carefully together. Take your time." },
  { id: "right", label: "Right answer", line: "Spot on! That careful thinking earned a bright gold star." },
  { id: "wrong", label: "Wrong answer", line: "Not quite yet. Let us look at the clue one more time." },
  { id: "happy", label: "Happy", line: "Hooray! Steady effort brings joyful results every time." },
  { id: "sad", label: "Sad", line: "Oops, a small slip. Honest effort matters most, try again." },
  { id: "hint", label: "Hint", line: "Here is a gentle clue: check the first sound or keyword in the prompt." },
] as const;

export const BUILDER_TEMPLATES: BuilderTemplate[] = [
  {
    id: "word-factory",
    title: "Word Factory",
    tier: "Premium",
    mechanic: "Spelling & Put in Order",
    interactionLabel: "Move letter crates on conveyor belt",
    description: "Spell 3-letter (Kindergarten) or 4-letter (1st Grade) words on an active conveyor belt to reveal the matching item.",
    ages: "Ages 4 to 8",
    sampleQuestions: [
      { id: "wf-1", prompt: "Spell the clever orange woodland animal (3 letters)", answer: "FOX", options: ["F", "O", "X", "B"], hint: "Starts with F, ends with X." },
      { id: "wf-2", prompt: "Spell the bright star that warms Earth (3 letters)", answer: "SUN", options: ["S", "U", "N", "T"], hint: "Shines in the daytime sky." },
      { id: "wf-3", prompt: "Spell a loyal reading companion book word (4 letters)", answer: "BOOK", options: ["B", "O", "O", "K", "P"], hint: "Has two O letters in the middle." },
      { id: "wf-4", prompt: "Spell a green leaf plant part (4 letters)", answer: "LEAF", options: ["L", "E", "A", "F", "R"], hint: "Grows on branches and absorbs sunlight." },
      { id: "wf-5", prompt: "Spell a glowing night sky point (4 letters)", answer: "STAR", options: ["S", "T", "A", "R", "M"], hint: "Starts with S and rhymes with car." },
    ],
  },
  {
    id: "shopping-trip",
    title: "Shopping Trip",
    tier: "Premium",
    mechanic: "Find & Match to Cart",
    interactionLabel: "Pick matching shelf items into cart",
    description: "Spot items from your shopping list on display shelves and place them into your cart across 3 rounds.",
    ages: "Ages 5 to 10",
    sampleQuestions: [
      { id: "st-1", prompt: "Pick the healthy fruit rich in vitamin C", answer: "Orange", options: ["Orange", "Soda Can", "Candy Bar", "Chip Bag"], hint: "Round citrus fruit." },
      { id: "st-2", prompt: "Pick the item needed for writing homework notes", answer: "Notebook", options: ["Toy Drum", "Notebook", "Paint Roller", "Slippers"], hint: "Has ruled paper pages." },
      { id: "st-3", prompt: "Pick a protein-rich food for balanced growth", answer: "Lentils", options: ["Lentils", "Icing", "Gum", "Popcorn"], hint: "Used in warm dal soup." },
    ],
  },
  {
    id: "sorting-station",
    title: "Sorting Station",
    tier: "Premium",
    mechanic: "Categories & Tap to Sort",
    interactionLabel: "Send belt items to Left or Right bin",
    description: "Items ride down the sorting belt. Route each item into the correct category bin before the belt stops.",
    ages: "Ages 6 to 12",
    sampleQuestions: [
      { id: "ss-1", prompt: "Sort: Apple Peel -> Compost Bin or Plastic Bin?", answer: "Compost Bin", options: ["Compost Bin", "Plastic Bin"], hint: "Food scraps break down naturally." },
      { id: "ss-2", prompt: "Sort: Glass Jar -> Recyclable Bin or Food Waste?", answer: "Recyclable Bin", options: ["Recyclable Bin", "Food Waste"], hint: "Glass can be melted and reused." },
      { id: "ss-3", prompt: "Sort: Saying Please -> Good Manners or Rude Habit?", answer: "Good Manners", options: ["Good Manners", "Rude Habit"], hint: "Polite words show respect." },
    ],
  },
  {
    id: "star-pop",
    title: "Star Pop",
    tier: "Standard",
    mechanic: "Multiple Choice Orbit",
    interactionLabel: "Tap the correct orbiting planet",
    description: "Three answer planets float across space. Select the accurate answer without bumping the station shield.",
    ages: "Ages 6 to 16",
    sampleQuestions: [
      { id: "sp-1", prompt: "Which planet is closest to the Sun?", answer: "Mercury", options: ["Mercury", "Mars", "Venus"], hint: "Smallest inner rocky planet." },
      { id: "sp-2", prompt: "What is 8 x 7?", answer: "56", options: ["54", "56", "63"], hint: "Seven eights." },
      { id: "sp-3", prompt: "Which gas do plants absorb during photosynthesis?", answer: "Carbon Dioxide", options: ["Oxygen", "Carbon Dioxide", "Nitrogen"], hint: "Its formula is CO2." },
    ],
  },
  {
    id: "picture-puzzle",
    title: "Picture Puzzle",
    tier: "Standard",
    mechanic: "Visual Thinking & Tile Placement",
    interactionLabel: "Place tiles into glowing slots",
    description: "Match clues to place puzzle tiles into their matching slots and reveal the completed scene.",
    ages: "Ages 5 to 12",
    sampleQuestions: [
      { id: "pp-1", prompt: "Top-left sky slot: What shines over daytime hills?", answer: "Morning Sun", options: ["Morning Sun", "Submarine", "Snowman"], hint: "Appears in the sky at dawn." },
      { id: "pp-2", prompt: "Center bridge slot: What carries trains across a valley?", answer: "Truss Bridge", options: ["Truss Bridge", "Tea Cup", "Cloud"], hint: "Built from strong steel triangles." },
      { id: "pp-3", prompt: "Bottom garden slot: What blooms toward sunlight?", answer: "Sunflower", options: ["Sunflower", "Anchor", "Compass"], hint: "Tall yellow garden plant." },
    ],
  },
  {
    id: "drone-drop",
    title: "Drone Drop",
    tier: "Standard",
    mechanic: "Target Delivery",
    interactionLabel: "Drop parcel on 1 of 3 landing pads",
    description: "Guide the supply drone to drop its learning parcel onto the right landing pad.",
    ages: "Ages 7 to 14",
    sampleQuestions: [
      { id: "dd-1", prompt: "Deliver the water supply to India's longest river pad:", answer: "Ganga", options: ["Ganga", "Thames", "Nile"], hint: "Flows across northern India." },
      { id: "dd-2", prompt: "Deliver the 180-degree protractor to:", answer: "Straight Line", options: ["Right Angle", "Straight Line", "Acute Angle"], hint: "Half of a full 360-degree turn." },
      { id: "dd-3", prompt: "Deliver the SI unit of force:", answer: "Newton", options: ["Joule", "Watt", "Newton"], hint: "Named after Sir Isaac Newton." },
    ],
  },
  {
    id: "battery-boost",
    title: "Battery Boost",
    tier: "Standard",
    mechanic: "Power Matching",
    interactionLabel: "Select the matching battery pack",
    description: "Choose the matching energy cell to recharge the mascot helper.",
    ages: "Ages 7 to 14",
    sampleQuestions: [
      { id: "bb-1", prompt: "Circuit needs 12V total from two equal cells in series. Pick one cell:", answer: "6V Cell", options: ["3V Cell", "6V Cell", "9V Cell"], hint: "6V + 6V = 12V." },
      { id: "bb-2", prompt: "Which material conducts electricity cleanly?", answer: "Copper Wire", options: ["Dry Wood", "Copper Wire", "Rubber"], hint: "Metal inside home cables." },
      { id: "bb-3", prompt: "If I = 2A and R = 5 ohm, Voltage V = ?", answer: "10V", options: ["7V", "10V", "2.5V"], hint: "Use V = I x R." },
    ],
  },
  {
    id: "satellite-link",
    title: "Satellite Link",
    tier: "Standard",
    mechanic: "Signal Lock",
    interactionLabel: "Aim ground dish at 1 of 3 satellites",
    description: "Lock the ground antenna beam onto the satellite carrying the correct answer.",
    ages: "Ages 9 to 16",
    sampleQuestions: [
      { id: "sl-1", prompt: "Which orbit keeps a weather satellite over the same spot above the equator?", answer: "Geostationary", options: ["Geostationary", "Lunar", "Submarine"], hint: "Geo means Earth, stationary means fixed spot." },
      { id: "sl-2", prompt: "Speed of light in vacuum is roughly:", answer: "300,000 km/s", options: ["340 m/s", "300,000 km/s", "1,500 km/h"], hint: "Fast enough to circle Earth 7.5 times per second." },
      { id: "sl-3", prompt: "Which wave carries radio signals to satellites?", answer: "Electromagnetic", options: ["Sound", "Water", "Electromagnetic"], hint: "Travels through empty space without air." },
    ],
  },
  {
    id: "solar-snap",
    title: "Solar Snap",
    tier: "Standard",
    mechanic: "Memory Pair Match",
    interactionLabel: "Flip solar panels to match pairs",
    description: "Flip face-down solar panels (read aloud on flip) to match clean energy pairs and spin the wind turbine.",
    ages: "Ages 5 to 12",
    sampleQuestions: [
      { id: "sn-1", prompt: "Solar Panel", answer: "Sunlight Energy", options: ["Sunlight Energy", "Coal Smoke"], hint: "Photovoltaic panels convert sunlight." },
      { id: "sn-2", prompt: "Wind Turbine", answer: "Moving Air", options: ["Moving Air", "Tidal Wave"], hint: "Blades spin in wind." },
      { id: "sn-3", prompt: "Hydro Dam", answer: "Flowing River", options: ["Flowing River", "Lightning"], hint: "Hydro means water." },
    ],
  },
  {
    id: "water-cycle",
    title: "Water Cycle",
    tier: "Standard",
    mechanic: "Sequencing in Order",
    interactionLabel: "Order stage cards along the river stones",
    description: "Arrange river process cards in proper natural sequence to light the lantern.",
    ages: "Ages 6 to 12",
    sampleQuestions: [
      { id: "wc-1", prompt: "Step 1 of Water Cycle: Sun warms lakes and oceans into vapor.", answer: "Evaporation", options: ["Evaporation", "Precipitation", "Collection"], hint: "Liquid turns into rising vapor." },
      { id: "wc-2", prompt: "Step 2: Rising vapor cools high in the sky to form clouds.", answer: "Condensation", options: ["Runoff", "Condensation", "Evaporation"], hint: "Vapor condenses into tiny droplets." },
      { id: "wc-3", prompt: "Step 3: Heavy cloud droplets fall back to Earth as rain or snow.", answer: "Precipitation", options: ["Precipitation", "Evaporation", "Transpiration"], hint: "Rain, sleet, or snow." },
    ],
  },
  {
    id: "rocket-launch",
    title: "Rocket Launch",
    tier: "Standard",
    mechanic: "Fuel Hatch Target",
    interactionLabel: "Load the right fuel cell for liftoff",
    description: "Load the correct calculation cell from the launch rack into the booster hatch to trigger liftoff.",
    ages: "Ages 8 to 15",
    sampleQuestions: [
      { id: "rl-1", prompt: "Escape velocity check: Solve 15 x 4 - 18", answer: "42", options: ["42", "52", "38"], hint: "60 minus 18." },
      { id: "rl-2", prompt: "Which law explains rocket exhaust pushing down to lift up?", answer: "Newton's 3rd Law", options: ["Newton's 1st Law", "Newton's 3rd Law", "Hooke's Law"], hint: "Action and equal opposite reaction." },
      { id: "rl-3", prompt: "Solve for t: 4t + 8 = 36", answer: "7", options: ["6", "7", "8"], hint: "36 - 8 = 28, divide by 4." },
    ],
  },
  {
    id: "greenhouse-grow",
    title: "Greenhouse Grow",
    tier: "Standard",
    mechanic: "Plant Care Match",
    interactionLabel: "Select the matching care bottle",
    description: "Select the right nutrient or condition bottle for the greenhouse pot. Three healthy blooms complete the round.",
    ages: "Ages 5 to 12",
    sampleQuestions: [
      { id: "gg-1", prompt: "Leaves look pale and need light energy to make food. Choose:", answer: "Morning Sunlight", options: ["Morning Sunlight", "Ice Cubes", "Dark Box"], hint: "Needed for chlorophyll photosynthesis." },
      { id: "gg-2", prompt: "Soil is dry and crumbly. What does the sprout need?", answer: "Gentle Watering", options: ["Gentle Watering", "Salt Water", "Sand"], hint: "Roots absorb fresh water." },
      { id: "gg-3", prompt: "What helps recycle kitchen veggie peels into rich plant soil?", answer: "Compost", options: ["Compost", "Plastic Wrap", "Chalk"], hint: "Natural decomposed organic matter." },
    ],
  },
];

export const BUILDER_TIERS = [
  {
    name: "Free",
    price: "$0",
    note: "Preview / Sample Tier",
    limits: "3 custom games, up to 3 edits each, shareable student link",
  },
  {
    name: "Starter",
    price: "$59/yr",
    note: "Reference Plan",
    limits: "25 custom games, all 9 Standard templates, unlimited edits",
  },
  {
    name: "Plus",
    price: "$119/yr",
    note: "Reference Plan",
    limits: "Unlimited games, all 12 templates including 3 Premium modes",
  },
  {
    name: "Pro & Schools",
    price: "$299/yr",
    note: "Reference Plan",
    limits: "Multi-teacher workspace, SCORM/xAPI export options",
  },
];
