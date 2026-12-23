"use client";

import React, { useState } from "react";
import type { GameCatalogItem } from "@/data/gamesCatalog";
import { useNirmaan } from "@/lib/nirmaanStore";
import { playClickPop, playRetryTone, playSuccessChime, playVictoryFanfare } from "@/lib/sfx";

export function AdventureSkillsEngine({ game }: { game: GameCatalogItem }) {
  const { recordGameCompletion, speakText } = useNirmaan();
  const [notice, setNotice] = useState("");
  const [sfxOn, setSfxOn] = useState(true);

  // Dino Safari
  const [spottedDinos, setSpottedDinos] = useState<string[]>(["Triceratops"]);

  // Cleopatra & Silk Road story step
  const [storyStep, setStoryStep] = useState(0);
  const [waterSupply, setWaterSupply] = useState(6);

  // Machu Picchu 360 pan
  const [panDeg, setPanDeg] = useState(90);

  // LetterVille 5-day town errands
  const [errandDay, setErrandDay] = useState(0);
  const [builtLetters, setBuiltLetters] = useState<string[]>([]);
  const [lvLang, setLvLang] = useState<"EN" | "ES" | "PT" | "ZH">("EN");

  // Sum-Thing's Cooking
  const [kitchenOrder, setKitchenOrder] = useState(0);
  const [kitchenGuess, setKitchenGuess] = useState("");
  const [kitchenMsg, setKitchenMsg] = useState("");

  // Little Gardener
  const [gardenStage, setGardenStage] = useState(0);

  const errandWords = [
    { day: "Day 1: Bakery", word: "BUN", hint: "Warm baked bread roll", es: "PAN", pt: "PAO", zh: "BAO" },
    { day: "Day 2: Grocery", word: "JAM", hint: "Sweet fruit spread", es: "UVA", pt: "UVA", zh: "GUO" },
    { day: "Day 3: Post Office", word: "BOX", hint: "Parcel sent to a friend", es: "CAJ", pt: "CXA", zh: "HE" },
    { day: "Day 4: Pet Shop", word: "PUP", hint: "Friendly young dog", es: "PER", pt: "CAO", zh: "GOU" },
    { day: "Day 5: Doctor", word: "AID", hint: "First-aid bandage care", es: "SAL", pt: "CUR", zh: "YI" },
  ];
  const activeErrand = errandWords[errandDay];
  const targetWord = activeErrand.word;
  const letterPool = Array.from(new Set([...targetWord.split(""), "M", "S", "T"])).slice(0, 5);

  const cookingOrders = [
    { prompt: "Monster Guest asks for: 3 red apples + 4 bananas. Total fruits?", left: 3, right: 4, ans: "7" },
    { prompt: "You baked 9 oat cookies and shared 4 with a neighbor. How many left?", left: 9, right: 4, ans: "5" },
    { prompt: "Double a soup recipe that needs 6 carrots. Total carrots?", left: 6, right: 6, ans: "12" },
  ];

  const completeNow = (msg?: string) => {
    playVictoryFanfare(sfxOn);
    recordGameCompletion(game.slug, 15);
    setNotice(msg || `Completed ${game.title} and earned 15 stars!`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#faf7e8] px-4 py-2.5 rounded-xl border border-[#e5dec9] text-xs">
        <span className="font-bold text-[#92400e]">Adventure Visual Mode Active</span>
        <button
          type="button"
          onClick={() => setSfxOn((s) => !s)}
          className="bg-[#001f3f] text-white font-bold px-3 py-1.5 rounded-lg"
        >
          Sound FX: {sfxOn ? "On" : "Off"}
        </button>
      </div>

      {notice && (
        <div role="status" className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-xl text-sm font-semibold">
          {notice}
        </div>
      )}

      {/* PIP'S DINO SAFARI */}
      {game.slug === "dino-safari" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <img
            src="/images/adventure-safari-world.jpg"
            alt="Prehistoric fern safari valley with triceratops, mountain ruins, and caravan island"
            width={1280}
            height={720}
            className="w-full h-52 object-cover rounded-xl border border-[#e5dec9]"
          />
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h2 className="text-lg font-bold text-[#001f3f]">Pip&apos;s Dino Safari &amp; Field Wiki</h2>
            <span className="text-xs font-bold bg-[#faf7e8] text-[#92400e] px-3 py-1.5 rounded-lg border border-[#e5dec9]">
              Wiki Entries: {spottedDinos.length} / 4
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: "Triceratops", habitat: "Fern Forest", diet: "Herbivore (flat grinding teeth)" },
              { name: "Brachiosaurus", habitat: "High Canopy", diet: "Herbivore (long neck for tall treetops)" },
              { name: "Stegosaurus", habitat: "River Delta", diet: "Herbivore (armored plates for defense)" },
              { name: "Allosaurus", habitat: "Red Canyon", diet: "Carnivore (sharp teeth)" },
            ].map((dino) => {
              const found = spottedDinos.includes(dino.name);
              return (
                <div key={dino.name} className="p-4 rounded-xl bg-[#fffff0] border border-[#e5dec9] space-y-2">
                  <div className="flex justify-between items-center">
                    <strong className="text-[#001f3f]">{dino.name}</strong>
                    <span className="text-xs text-[#92400e] font-bold">{dino.habitat}</span>
                  </div>
                  <p className="text-xs text-slate-700">{found ? dino.diet : "Scan habitat to unlock wiki card."}</p>
                  <button
                    type="button"
                    onClick={() => {
                      playSuccessChime(sfxOn);
                      if (!found) setSpottedDinos((prev) => [...prev, dino.name]);
                      speakText(`${dino.name} lives in the ${dino.habitat}. ${dino.diet}`);
                    }}
                    className={`w-full py-2 rounded-lg text-xs font-bold min-h-[38px] ${
                      found ? "bg-emerald-700 text-white" : "bg-[#001f3f] text-white"
                    }`}
                  >
                    {found ? "Logged in Dino Wiki (Read Aloud)" : "Spot & Log Dinosaur"}
                  </button>
                </div>
              );
            })}
          </div>

          {spottedDinos.length === 4 && (
            <button type="button" onClick={() => completeNow()} className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
              Wiki Complete! Claim +15 Stars
            </button>
          )}
        </div>
      )}

      {/* CLEOPATRA */}
      {game.slug === "cleopatra" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <svg viewBox="0 0 560 150" className="w-full h-40 bg-[#001f3f] rounded-xl" role="img" aria-label="Ancient Alexandria harbor and lighthouse scene">
            <rect x="0" y="112" width="560" height="38" fill="#0369a1" />
            <polygon points="80,112 140,38 200,112" fill="#d97706" />
            <polygon points="160,112 225,52 290,112" fill="#f5b700" />
            <rect x="430" y="34" width="26" height="78" fill="#fffff0" />
            <circle cx="443" cy="28" r="10" fill="#fde047" />
            <text x="20" y="32" fill="#f5b700" fontSize="13" fontWeight="bold">Alexandria Scene {storyStep + 1} / 3</text>
          </svg>
          <h2 className="text-lg font-bold text-[#001f3f]">Alexandria Story Quest (Scene {storyStep + 1} of 3)</h2>
          <div className="bg-[#faf7e8] p-5 rounded-xl border border-[#e5dec9] text-sm text-[#001f3f] leading-relaxed">
            {storyStep === 0 &&
              "Scene 1: Scholars in the Great Library of Alexandria ask whether to copy arriving ships' scrolls and return the originals safely. What do you choose?"}
            {storyStep === 1 &&
              "Scene 2: The Nile flood was gentle this year. Farmers suggest storing 20% of surplus grain in public granaries for dry months."}
            {storyStep === 2 &&
              "Scene 3: Visiting envoys speak Greek, Egyptian, and Latin. Speaking their own languages builds lasting respect and peace."}
          </div>
          <div className="flex flex-wrap gap-3">
            {storyStep < 2 ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    playSuccessChime(sfxOn);
                    setStoryStep((s) => s + 1);
                  }}
                  className="bg-[#001f3f] text-white font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]"
                >
                  Choose Wise &amp; Fair Action
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClickPop(sfxOn);
                    setStoryStep((s) => s + 1);
                  }}
                  className="border border-[#001f3f] text-[#001f3f] font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]"
                >
                  Ask Scholars First
                </button>
              </>
            ) : (
              <button type="button" onClick={() => completeNow()} className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
                Complete Alexandria Quest (+15 Stars)
              </button>
            )}
          </div>
        </div>
      )}

      {/* SILK ROAD */}
      {game.slug === "silk-road" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <svg viewBox="0 0 560 150" className="w-full h-40 bg-[#faf7e8] rounded-xl border border-[#e5dec9]" role="img" aria-label="Silk Road caravan route map">
            <path d="M55,105 Q190,45 310,95 T505,65" fill="none" stroke="#92400e" strokeWidth="3.5" strokeDasharray="7 5" />
            {[
              { x: 55, y: 105, name: "Chang'an" },
              { x: 195, y: 65, name: "Dunhuang" },
              { x: 350, y: 92, name: "Kashgar" },
              { x: 505, y: 65, name: "Samarkand" },
            ].map((stop, idx) => (
              <g key={stop.name}>
                <circle cx={stop.x} cy={stop.y} r={idx === storyStep ? 13 : 9} fill={idx <= storyStep ? "#001f3f" : "#ffffff"} stroke="#f5b700" strokeWidth="3" />
                <text x={stop.x} y={stop.y + 24} textAnchor="middle" fill="#001f3f" fontSize="11" fontWeight="bold">
                  {stop.name}
                </text>
              </g>
            ))}
          </svg>
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h2 className="text-lg font-bold text-[#001f3f]">Silk Road Caravan (c. 100 BCE)</h2>
            <span className="text-xs font-bold bg-[#faf7e8] text-[#92400e] px-3 py-1.5 rounded-lg border border-[#e5dec9]">
              Water Skins: {waterSupply} | Stop {storyStep + 1} / 4
            </span>
          </div>
          <div className="bg-[#fffff0] p-5 rounded-xl border border-[#e5dec9] text-sm text-slate-700 leading-relaxed">
            {storyStep === 0 && "Departing Chang'an with silk bolts and paper scrolls. Ahead lies Dunhuang Oasis."}
            {storyStep === 1 && "At Dunhuang Oasis: refill water skins before crossing the Taklamakan edge."}
            {storyStep === 2 && "In Kashgar Bazaar: trade fairly with merchants bringing glass, saffron, and jade."}
            {storyStep === 3 && "Arrived in Samarkand! Ideas, astronomy, and textiles exchanged peacefully."}
          </div>
          <div className="flex flex-wrap gap-3">
            {storyStep < 3 ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    playSuccessChime(sfxOn);
                    setWaterSupply((w) => w + 2);
                    setStoryStep((s) => s + 1);
                  }}
                  className="bg-[#001f3f] text-white font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]"
                >
                  Rest &amp; Refill Water (+2) then Travel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClickPop(sfxOn);
                    setWaterSupply((w) => Math.max(1, w - 1));
                    setStoryStep((s) => s + 1);
                  }}
                  className="border border-[#001f3f] text-[#001f3f] font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]"
                >
                  March Direct (-1 Water)
                </button>
              </>
            ) : (
              <button type="button" onClick={() => completeNow()} className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
                Complete Caravan Expedition (+15 Stars)
              </button>
            )}
          </div>
        </div>
      )}

      {/* MACHU PICCHU 360 */}
      {game.slug === "machu-picchu" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h2 className="text-lg font-bold text-[#001f3f]">Andes Lookout: 360-Degree View (2,430 m Elevation)</h2>
            <span className="text-xs font-bold text-[#92400e]">Compass Heading: {panDeg} deg</span>
          </div>

          <svg viewBox="0 0 560 175" className="w-full h-44 bg-[#001f3f] rounded-2xl" role="img" aria-label="360-degree Andes horizon view">
            <g transform={`translate(${120 - panDeg * 0.65}, 0)`}>
              <polygon points="0,160 110,40 220,160" fill="#1e3a8a" />
              <polygon points="170,160 310,28 450,160" fill="#0f766e" />
              <polygon points="380,160 510,50 640,160" fill="#1e40af" />
              <rect x="275" y="106" width="70" height="54" fill="#d97706" />
              <line x1="255" y1="126" x2="365" y2="126" stroke="#fffff0" strokeWidth="3" />
              <line x1="255" y1="142" x2="365" y2="142" stroke="#fffff0" strokeWidth="3" />
            </g>
            <circle cx="495" cy="36" r="16" fill="#f5b700" />
          </svg>

          <div className="bg-[#001f3f] text-white p-5 rounded-2xl space-y-2">
            <div className="text-xs font-bold text-[#f5b700]">
              {panDeg < 120
                ? "East View: Agricultural Stone Terraces preventing erosion"
                : panDeg < 240
                ? "South View: Temple of the Sun precision dry-stone masonry"
                : "West View: Huayna Picchu peak & Urubamba river canyon"}
            </div>
            <p className="text-sm text-slate-200">
              {panDeg < 120
                ? "Inca engineers layered gravel, sand, and rich topsoil on stepped terraces so heavy mountain rain drained smoothly without landslides."
                : panDeg < 240
                ? "Interlocking granite stones were carved without mortar so the walls flex safely during Andes earthquakes."
                : "The Urubamba River wraps around three sides of the mountain ridge 450 meters below."}
            </p>
          </div>

          <div>
            <label htmlFor="machu-pan" className="block text-sm font-bold text-[#001f3f] mb-1">
              Rotate 360-Degree Viewfinder: {panDeg} degrees
            </label>
            <input id="machu-pan" type="range" min="0" max="359" value={panDeg} onChange={(e) => setPanDeg(Number(e.target.value))} className="w-full" />
          </div>

          <button type="button" onClick={() => completeNow()} className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
            Save Geography Field Log (+15 Stars)
          </button>
        </div>
      )}

      {/* LETTERVILLE */}
      {game.slug === "letterville" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          {/* 5-Day Town Map Strip */}
          <div className="grid grid-cols-5 gap-2">
            {errandWords.map((ew, i) => (
              <div
                key={ew.day}
                className={`p-2.5 rounded-xl border text-center text-xs font-bold ${
                  i === errandDay
                    ? "bg-[#001f3f] text-[#f5b700] border-[#001f3f]"
                    : i < errandDay
                    ? "bg-emerald-50 text-emerald-900 border-emerald-300"
                    : "bg-[#fffff0] text-slate-600 border-[#e5dec9]"
                }`}
              >
                {ew.day}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#001f3f]">{activeErrand.day}</h2>
              <p className="text-xs text-slate-600">Clue: {activeErrand.hint}</p>
            </div>
            <div className="flex gap-1.5">
              {(["EN", "ES", "PT", "ZH"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLvLang(l)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    lvLang === l ? "bg-[#001f3f] text-white" : "bg-[#faf7e8] text-[#001f3f] border border-[#e5dec9]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#faf7e8] p-5 rounded-xl border border-[#e5dec9] space-y-4 text-center">
            <div className="text-xs font-bold text-[#92400e]">
              Word in {lvLang}: {lvLang === "EN" ? targetWord : lvLang === "ES" ? activeErrand.es : lvLang === "PT" ? activeErrand.pt : activeErrand.zh}
            </div>
            <div className="flex justify-center gap-3">
              {targetWord.split("").map((ch, idx) => (
                <div
                  key={idx}
                  className="w-14 h-14 rounded-xl bg-white border-2 border-[#001f3f] flex items-center justify-center text-2xl font-extrabold text-[#001f3f]"
                >
                  {builtLetters[idx] || "_"}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              {letterPool.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  onClick={() => {
                    playClickPop(sfxOn);
                    if (builtLetters.length < targetWord.length) {
                      setBuiltLetters((prev) => [...prev, letter]);
                      speakText(letter);
                    }
                  }}
                  className="w-12 h-12 rounded-xl bg-[#001f3f] hover:bg-[#0a2a4d] text-white font-bold text-lg"
                >
                  {letter}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setBuiltLetters([])}
                className="px-4 h-12 rounded-xl border border-[#001f3f] text-[#001f3f] font-bold text-xs"
              >
                Clear
              </button>
            </div>
            {builtLetters.join("") === targetWord && (
              <div className="space-y-2">
                <p className="text-sm font-bold text-emerald-800">Word blended: {targetWord}!</p>
                <button
                  type="button"
                  onClick={() => {
                    playSuccessChime(sfxOn);
                    setBuiltLetters([]);
                    if (errandDay < errandWords.length - 1) {
                      setErrandDay((d) => d + 1);
                    } else {
                      completeNow("All 5 LetterVille town errands completed! +15 Stars.");
                    }
                  }}
                  className="bg-[#f5b700] text-[#001f3f] font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]"
                >
                  {errandDay < errandWords.length - 1 ? "Next Town Errand" : "Finish 5-Day Tour (+15 Stars)"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUM-THING'S COOKING */}
      {game.slug === "sum-things-cooking" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <h2 className="text-lg font-bold text-[#001f3f]">
            Kitchen Math Order {kitchenOrder + 1} of {cookingOrders.length}
          </h2>
          <svg viewBox="0 0 520 120" className="w-full h-32 bg-[#fffff0] rounded-xl border border-[#e5dec9]" role="img" aria-label="Kitchen fruit counter">
            {Array.from({ length: cookingOrders[kitchenOrder].left }).map((_, i) => (
              <circle key={`l-${i}`} cx={38 + i * 26} cy="56" r="10" fill="#dc2626" />
            ))}
            <text x="260" y="62" textAnchor="middle" fill="#001f3f" fontWeight="bold" fontSize="22">
              {kitchenOrder === 1 ? "-" : "+"}
            </text>
            {Array.from({ length: cookingOrders[kitchenOrder].right }).map((_, i) => (
              <circle key={`r-${i}`} cx={310 + i * 26} cy="56" r="10" fill="#f5b700" stroke="#001f3f" strokeWidth="1.5" />
            ))}
          </svg>
          <p className="text-base font-medium text-[#001f3f] bg-[#faf7e8] p-4 rounded-xl border border-[#e5dec9]">
            {cookingOrders[kitchenOrder].prompt}
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <label htmlFor="cook-ans" className="text-sm font-bold text-[#001f3f]">Your Count:</label>
            <input
              id="cook-ans"
              type="number"
              value={kitchenGuess}
              onChange={(e) => setKitchenGuess(e.target.value)}
              className="w-28 px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
            />
            <button
              type="button"
              onClick={() => {
                if (kitchenGuess.trim() === cookingOrders[kitchenOrder].ans) {
                  playSuccessChime(sfxOn);
                  setKitchenMsg("Delicious! Exact count.");
                  if (kitchenOrder < cookingOrders.length - 1) {
                    setKitchenOrder((k) => k + 1);
                    setKitchenGuess("");
                  } else {
                    completeNow("All kitchen math orders cooked cleanly! +15 Stars.");
                  }
                } else {
                  playRetryTone(sfxOn);
                  setKitchenMsg("Recount the ingredients gently and try again.");
                }
              }}
              className="bg-[#001f3f] text-white font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px]"
            >
              Serve Dish
            </button>
          </div>
          {kitchenMsg && <p className="text-sm font-semibold text-[#92400e]">{kitchenMsg}</p>}
        </div>
      )}

      {/* LITTLE GARDENER */}
      {game.slug === "little-gardener" && (
        <div className="bg-white border border-[#e5dec9] rounded-2xl p-6 space-y-5">
          <h2 className="text-lg font-bold text-[#001f3f]">Living Garden Almanac (Playgroup &amp; Primary)</h2>
          <svg viewBox="0 0 500 170" className="w-full h-44 bg-[#fffff0] rounded-xl border border-[#e5dec9]" role="img" aria-label="Interactive plant growth visual">
            <circle cx="430" cy="40" r="22" fill="#f5b700" />
            <rect x="0" y="130" width="500" height="40" fill="#78350f" />
            {gardenStage >= 1 && <ellipse cx="250" cy="132" rx="18" ry="8" fill="#451a03" />}
            {gardenStage >= 2 && (
              <>
                <line x1="250" y1="130" x2="250" y2="85" stroke="#15803d" strokeWidth="6" />
                <ellipse cx="232" cy="100" rx="16" ry="7" fill="#22c55e" />
                <ellipse cx="268" cy="96" rx="16" ry="7" fill="#22c55e" />
              </>
            )}
            {gardenStage >= 3 && (
              <>
                <line x1="250" y1="85" x2="250" y2="54" stroke="#15803d" strokeWidth="6" />
                <circle cx="250" cy="48" r="22" fill="#f5b700" />
                <circle cx="250" cy="48" r="10" fill="#78350f" />
              </>
            )}
          </svg>
          <div className="bg-[#faf7e8] p-5 rounded-2xl border border-[#e5dec9] text-center space-y-4">
            <div className="text-base font-bold text-[#001f3f]">
              {gardenStage === 0 && "Step 1: Prepare warm garden soil with your trowel."}
              {gardenStage === 1 && "Step 2: Plant the sunflower seed gently into the soil."}
              {gardenStage === 2 && "Step 3: Give fresh morning water and sunlight."}
              {gardenStage === 3 && "Bloom Complete! A bright golden sunflower opened in your almanac."}
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  playClickPop(sfxOn);
                  setGardenStage(1);
                }}
                className="px-4 py-3 rounded-xl bg-white border border-[#001f3f] text-sm font-bold min-h-[44px]"
              >
                1. Dig Soil
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickPop(sfxOn);
                  setGardenStage(2);
                }}
                className="px-4 py-3 rounded-xl bg-white border border-[#001f3f] text-sm font-bold min-h-[44px]"
              >
                2. Plant Seed
              </button>
              <button
                type="button"
                onClick={() => {
                  playSuccessChime(sfxOn);
                  setGardenStage(3);
                }}
                className="px-4 py-3 rounded-xl bg-white border border-[#001f3f] text-sm font-bold min-h-[44px]"
              >
                3. Water &amp; Sun
              </button>
            </div>
            {gardenStage === 3 && (
              <button type="button" onClick={() => completeNow()} className="bg-[#f5b700] text-[#001f3f] font-bold px-6 py-3 rounded-xl text-sm min-h-[44px]">
                Save Sunflower to Almanac (+15 Stars)
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
