// v4.3 Priority practice: Elli's December homework (week of Nov 30 – Dec 11, 2026).
// Sources (photos in /workspace/elli-homework-dec2026/): Earth Systems Study Guide (Diffit, test 12/2/26),
// Math Homework for the week of Nov 30–Dec 11, and the Reading/Cycle Words choice board (Cycle 62 & 63, due Dec 11).
import { BANK, SKILLS, letters } from "./bank";
import type { Q, St } from "./bank";

export const PRIO_SKILLS = ["esq", "land", "fact", "tool", "expf", "wp", "three", "patt", "nl", "cyc", "sort", "heart", "rbw", "cv"];;
export const PRIO_AREAS: { k: "sci" | "math" | "spell"; name: string; e: string; skills: string[]; lessons: string[]; c: string }[] = [
  { k: "sci", name: "Science: Earth Systems", e: "🌎", skills: ["esq", "land"], lessons: ["esq", "land"], c: "linear-gradient(135deg,#81c784,#4fc3f7)" },
  { k: "math", name: "Math: Homework Sheet", e: "🦄", skills: ["fact", "tool", "expf", "wp", "three", "patt", "nl"], lessons: ["fact", "tool", "expf", "wp", "patt", "nl"], c: "linear-gradient(135deg,#ff7eb3,#ff5fa2)" },
  { k: "spell", name: "Spelling: Cycle 62 & 63", e: "🐝", skills: ["cyc", "sort", "heart", "rbw", "cv"], lessons: ["cyc"], c: "linear-gradient(135deg,#c39bff,#9575cd)" },
];
export const isPrio = (sk: string) => PRIO_SKILLS.includes(sk);

SKILLS.push(
  { id: "esq", subj: "sci", lv: "core", name: "Asking Good Questions", icon: "❓", std: "Earth Systems study guide (12/2): pick the question that finds the cause or the effect" },
  { id: "land", subj: "sci", lv: "core", name: "Landforms & Events", icon: "⛰️", std: "Earth Systems study guide (12/2): mountain, river, valley; earthquake, volcano" },
  { id: "fact", subj: "math", lv: "core", name: "Fact Fluency", icon: "⚡", std: "Math homework Day 1: fact fluency (make a ten)" },
  { id: "tool", subj: "math", lv: "core", name: "Measuring Tools", icon: "📏", std: "Math homework Day 2 & 8: ruler, yardstick, measuring tape; inches" },
  { id: "expf", subj: "math", lv: "core", name: "Expanded Form", icon: "🧱", std: "Math homework Day 3: expanded form (562, 863, 123)" },
  { id: "wp", subj: "math", lv: "core", name: "Story Problems", icon: "🕵️‍♀️", std: "Math homework Day 4 & 7: Joelle 27 − 12, Bob 45 − 23 (Sign Detective)" },
  { id: "three", subj: "math", lv: "core", name: "Adding 3 Numbers", icon: "➕", std: "Math homework Day 5: 12 + 34 + 67" },
  { id: "patt", subj: "math", lv: "core", name: "Patterns", icon: "🔁", std: "Math homework Day 6: 25, 75, ..." },
  { id: "nl", subj: "math", lv: "core", name: "Number Line Adding", icon: "🐸", std: "Math homework Day 9: open number line 64 + 21" },
  { id: "cyc", subj: "spell", lv: "core", name: "Spelling Test", icon: "📝", std: "Cycle 62 & 63 words: hear and spell" },
  { id: "sort", subj: "spell", lv: "core", name: "Pattern Sort", icon: "🗂️", std: "Choice board: sort by spelling pattern (-able/-ible, -cal/-cle/-al)" },
  { id: "heart", subj: "spell", lv: "core", name: "Heart Words", icon: "❤️", std: "Cycle 62 & 63 heart words: area, sign, business, though, guess, laugh, through" },
  { id: "rbw", subj: "spell", lv: "core", name: "Rainbow Write", icon: "🌈", std: "Choice board: Rainbow Write (practice)" },
  { id: "cv", subj: "spell", lv: "core", name: "Color Write", icon: "🖍️", std: "Choice board: 2 colors, one for consonants, one for vowels" },
  { id: "cw62", subj: "list", lv: "core", name: "Cycle 62 Word List", icon: "🐝", std: "Cycle 62 word list (week of Nov 30)" },
  { id: "cw63", subj: "list", lv: "core", name: "Cycle 63 Word List", icon: "🦋", std: "Cycle 63 word list (week of Dec 7)" },
);

/* ---------- cycle word lists (exact from the choice board) ---------- */
export type CW = { w: string; cyc: 62 | 63; heart: boolean; pat: string; sent: string; vow: number[]; trick?: string };
const cw = (w: string, cyc: 62 | 63, pat: string, sent: string, vow: string, heart = false, trick?: string): CW => ({ w, cyc, heart, pat, sent, vow: vow.split("").map(Number), trick });
// vow = positions (0-based) of the vowel LETTERS, as a 2nd grader colors them: a e i o u, and y when it is a vowel (bicycle, physical)
export const CYCLE: CW[] = [
  cw("horrible", 62, "-ible", "The storm made a horrible mess.", "147"),
  cw("possible", 62, "-ible", "Is it possible to fly to the moon?", "147"),
  cw("adorable", 62, "-able", "The puppy is so adorable.", "0257"),
  cw("feasible", 62, "-ible", "Is it feasible to finish today?", "1247"),
  cw("suitable", 62, "-able", "These shoes are suitable for running.", "1257"),
  cw("impossible", 62, "-ible", "Nothing is impossible if you keep trying.", "0258"),
  cw("flexible", 62, "-ible", "The bendy straw is flexible.", "2457"),
  cw("enjoyable", 62, "-able", "The picnic was enjoyable.", "02548", false, "The y in enjoyable is part of o-y, which says oy."),
  cw("available", 62, "-able", "Is a seat available?", "02568"),
  cw("drinkable", 62, "-able", "Is this water drinkable?", "2458"),
  cw("invisible", 62, "-ible", "The magic ring made her invisible.", "0258"),
  cw("area", 62, "heart", "We played in the grassy area.", "023", true, "Area has three vowels in a row: a, e, a."),
  cw("sign", 62, "heart", "The sign says stop.", "2", true, "The g in sign is silent. The i says its name."),
  cw("business", 62, "heart", "The bakery is a busy business.", "1456", true, "Business starts like busy: b-u-s."),
  cw("though", 62, "heart", "It was cold, though the sun was out.", "234", true, "Though has o-u-g-h, and it says long o."),
  cw("miracle", 63, "-cle", "The rainbow was a miracle.", "1246"),
  cw("comical", 63, "-cal", "The clown did a comical dance.", "1356"),
  cw("skeptical", 63, "-cal", "She was skeptical about the magic trick.", "2458"),
  cw("medical", 63, "-cal", "The doctor gave her medical care.", "1356"),
  cw("obstacle", 63, "-cle", "The rock was an obstacle in the road.", "0257"),
  cw("local", 63, "-al", "We shop at the local store.", "124"),
  cw("uncle", 63, "-cle", "My uncle has a red truck.", "024"),
  cw("bicycle", 63, "-cle", "I ride my bicycle to the park.", "1356"),
  cw("vocal", 63, "-cal", "She is vocal and loves to sing.", "124"),
  cw("physical", 63, "-cal", "We play games in physical education.", "257"),
  cw("article", 63, "-cle", "I read an article about fossils.", "0256"),
  cw("vehicle", 63, "-cle", "A car is a vehicle.", "1256"),
  cw("guess", 63, "heart", "Can you guess my secret?", "23", true, "Guess has u-e, and the u is silent."),
  cw("laugh", 63, "heart", "The funny joke made me laugh.", "12", true, "Laugh has a-u, and g-h says f."),
  cw("through", 63, "heart", "We walked through the tunnel.", "345", true, "Through has o-u-g-h, and it says oo."),
];
export const CBY: Record<string, CW> = Object.fromEntries(CYCLE.map((c) => [c.w, c]));
const spellSay = (c: CW) => `Spell ${c.w}. ${c.sent} Spell ${c.w}.`;
const VOWEL = "aeiou";
export const isVowelAt = (c: CW, i: number) => c.vow.includes(i);

/* ---------- helpers ---------- */
const add = (q: Omit<Q, "id">) => { const n = BANK.filter((x) => x.sk === q.sk).length; BANK.push({ id: q.sk + "-" + n, ...q } as Q); };
const abc = (ch: string[]) => ch.map((c, i) => `${"ABC"[i]}) ${c}`);
const stripL = (s: string) => s.replace(/^[A-C]\)\s*/, "");

/* ================= SCIENCE: Earth Systems ================= */
// [scene, caption, question, choices (3), correct index, steps]
type ES = { sc: string; cap: string; q: string; ch: string[]; a: number; why: string; her?: boolean; look: string; kind: "cause" | "effect" };
const TIP = "Pick the question that helps you figure out the cause or the effect.";
const CE: ES[] = [
  // --- her study guide (original wording from the photo kept only as the tested format; these use the same scene types) ---
  { sc: "treehouse", cap: "Look at this tree. What happened to it?", q: "Which question could you ask to help you determine what happened to the tree?", ch: ["What animals live near the tree that could have caused this?", "What was the weather like recently?", "Will the tree live?"], a: 1, kind: "cause", her: true,
    look: "A tree is lying on top of a house.", why: "What was the weather like recently asks about the cause. A big storm or strong wind could have knocked the tree down." },
  { sc: "cleared", cap: "A large wooded area is being cleared to make a new neighborhood.", q: "Which question can you ask to help you understand what happens to the animals that live there?", ch: ["What type of plants live in the woods?", "How many types of animals are in the wooded area?", "Where will the animals live once the woods are gone?"], a: 2, kind: "effect",
    look: "The woods are being cleared for new houses.", why: "Where will the animals live once the woods are gone asks about the effect on the animals." },
  { sc: "fallentrees", cap: "Students saw this picture, but their teacher did not tell them what happened.", q: "Which question will help the students begin to identify what happened in the picture?", ch: ["How are people going to clean up the mess?", "Why are all the trees laying in the same direction?", "Why is the tree on the house?"], a: 1, kind: "cause",
    look: "Many trees are lying on the ground, all in the same direction.", why: "Why are all the trees laying in the same direction asks about the cause. Something strong, like wind or water, pushed them all the same way." },
  { sc: "plastic", cap: "Plastic trash is floating in the water where animals live.", q: "Which question will help you answer what will MOST LIKELY happen to the animals that live in this environment?", ch: ["Will plastic cause animals to die?", "Who is responsible for dropping the plastic in the water?", "How much plastic is inside the water?"], a: 0, kind: "effect", her: true,
    look: "Plastic trash is floating in the water.", why: "Will plastic cause animals to die asks what will happen to the animals. That is the effect." },
  { sc: "floodbridge", cap: "The Flint River water levels rose and broke a major bridge in the community.", q: "Which of the following is the BEST question community members can ask about the bridge collapsing?", ch: ["Was there a major rainstorm that caused the water levels to rise?", "Did too many humans drive across the bridge and weigh it down?", "Did the strong wind cause the bridge to collapse?"], a: 0, kind: "cause",
    look: "The river water rose and broke a bridge.", why: "Was there a major rainstorm that caused the water levels to rise asks about the cause of the flood." },
  // --- original questions in the same style ---
  { sc: "mudslide", cap: "Mud and rocks slid down the hill and covered the road.", q: "Which question could you ask to help you figure out what caused the mud to slide?", ch: ["Who will clean the mud off the road?", "Did heavy rain make the hill wet and loose?", "What color is the mud?"], a: 1, kind: "cause",
    look: "Mud and rocks are all over the road.", why: "Did heavy rain make the hill wet and loose asks about the cause." },
  { sc: "drought", cap: "The pond dried up, and the plants around it turned brown.", q: "Which question will help you understand what happened to the animals that lived in the pond?", ch: ["How deep was the pond before?", "Where did the pond animals go when the water dried up?", "What kinds of plants grow near ponds?"], a: 1, kind: "effect",
    look: "The pond is dry and the plants are brown.", why: "Where did the pond animals go asks what happened to the animals. That is the effect." },
  { sc: "beach", cap: "Big waves crashed on the beach and washed away a lot of sand.", q: "Which question could you ask to help you determine what caused the sand to wash away?", ch: ["Was there a big storm with strong waves?", "Who likes to build sandcastles?", "How many shells are on the beach?"], a: 0, kind: "cause",
    look: "Big waves are washing sand away.", why: "Was there a big storm with strong waves asks about the cause." },
  { sc: "fire", cap: "A wildfire burned many trees in the forest.", q: "Which question will help you understand what will MOST LIKELY happen to the animals in the forest?", ch: ["Who started the fire?", "Where will the forest animals find a new home?", "What color was the smoke?"], a: 1, kind: "effect",
    look: "Fire burned the trees in the forest.", why: "Where will the forest animals find a new home asks what will happen to the animals. That is the effect." },
  { sc: "snow", cap: "Heavy snow piled up and broke the branches of a tree.", q: "Which question could you ask to help you figure out why the branches broke?", ch: ["Did the heavy snow weigh down the branches?", "What birds live in the tree?", "Will the tree grow new branches next year?"], a: 0, kind: "cause",
    look: "Snow is piled on broken branches.", why: "Did the heavy snow weigh down the branches asks about the cause." },
  { sc: "dam", cap: "People built a dam, and the river behind it turned into a lake.", q: "Which question will help you understand what happened to the fish that lived in the river?", ch: ["How long did it take to build the dam?", "How did the new lake change where the fish live?", "What is the dam made of?"], a: 1, kind: "effect",
    look: "A dam holds back the river and makes a lake.", why: "How did the new lake change where the fish live asks about the effect on the fish." },
  { sc: "wind", cap: "Strong winds blew the roof off a barn.", q: "Which question could you ask to help you determine what happened to the barn?", ch: ["Was there a big windstorm?", "What animals live in the barn?", "Who will fix the roof?"], a: 0, kind: "cause",
    look: "The barn's roof is gone.", why: "Was there a big windstorm asks about the cause." },
  { sc: "road", cap: "A new road was built through a meadow where deer live.", q: "Which question will help you understand what will MOST LIKELY happen to the deer?", ch: ["How many cars will use the road?", "Will the deer be able to find food and move safely?", "What is the road made of?"], a: 1, kind: "effect",
    look: "A road goes through the deer's meadow.", why: "Will the deer be able to find food and move safely asks what will happen to the deer. That is the effect." },
  { sc: "riverbank", cap: "The riverbank washed away, and a tree fell into the water.", q: "Which question could you ask to help you figure out what caused the riverbank to wash away?", ch: ["Did fast, high water wear away the dirt?", "What fish swim in the river?", "Will someone plant a new tree?"], a: 0, kind: "cause",
    look: "The riverbank is gone and a tree is in the water.", why: "Did fast, high water wear away the dirt asks about the cause." },
  { sc: "trash", cap: "Trash is piled up on the ground near a playground.", q: "Which question will help you understand what might happen to the children who play there?", ch: ["Who dropped the trash?", "Could the trash make the children sick?", "What color is the trash can?"], a: 1, kind: "effect",
    look: "Trash is on the ground by the playground.", why: "Could the trash make the children sick asks what might happen to the children. That is the effect." },
  { sc: "volcano", cap: "A volcano erupted and ash covered the town.", q: "Which question could you ask to help you figure out what happened in the town?", ch: ["Why did the volcano erupt and send out ash?", "How many people live in the town?", "Who will sweep the ash?"], a: 0, kind: "cause",
    look: "Ash from the volcano is covering the town.", why: "Why did the volcano erupt and send out ash asks about the cause." },
  { sc: "pond", cap: "A family of ducks lived in a pond. Then the pond was filled in to make a parking lot.", q: "Which question will help you understand what happens to the ducks?", ch: ["How many parking spaces are there?", "Where will the ducks live now that the pond is gone?", "What color are the ducks?"], a: 1, kind: "effect",
    look: "The pond is now a parking lot.", why: "Where will the ducks live now that the pond is gone asks about the effect on the ducks." },
  { sc: "crack", cap: "The ground cracked, and pictures fell off the walls in the houses.", q: "Which question could you ask to help you determine what caused the ground to crack?", ch: ["Did an earthquake shake the ground?", "Who will hang the pictures back up?", "What color are the walls?"], a: 0, kind: "cause",
    look: "The ground is cracked.", why: "Did an earthquake shake the ground asks about the cause." },
];
const CE_SKILL_STEP: St = { t: "Cause = WHY it happened\nEffect = WHAT happens next", say: "Remember: a cause is why something happened. An effect is what happens next. " + TIP };
for (const e of CE) {
  const ch = abc(e.ch); const ans = ch[e.a];
  const wrongWhy = e.ch.map((c, i) => (i === e.a ? "" : c)).filter(Boolean);
  add({ sk: "esq", kind: "mc", txt: e.q, say: `${e.cap} ${e.q}`, v: { k: "scene", sc: e.sc, cap: e.cap }, ch, ans, trick: e.her,
    steps: [
      { t: e.cap, say: `Look at the picture. ${e.cap}`, v: { k: "scene", sc: e.sc } },
      { t: e.kind === "cause" ? "What do we want to know? WHY it happened (the cause)" : "What do we want to know? WHAT HAPPENS NEXT (the effect)", say: e.kind === "cause" ? "Read the question. It wants a question that helps us find out why it happened. That is the cause." : "Read the question. It wants a question that helps us find out what happens next. That is the effect.", },
      { t: "Check each choice:\n" + e.ch.map((c, i) => `${"ABC"[i]}) ${i === e.a ? "✓ asks about the " + e.kind : "✗ not about the " + e.kind}`).join("\n"), say: `Check each choice. ${wrongWhy.length ? "Some choices ask about other things, like cleaning up or colors. Skip those." : ""} ${e.why}` },
      { t: ans, say: `So the best answer is ${"ABC"[e.a]}. ${stripL(ans)}` },
    ] });
}

// Landforms & events
type LE = { sc: string; cap: string; q: string; ch: string[]; a: number; def: string };
const LE: LE[] = [
  { sc: "mountain", cap: "Look at this landform.", q: "Which landform is shown in the picture?", ch: ["A mountain", "A valley", "A plateau"], a: 0, def: "A mountain is land that rises high above the land around it. It has a pointed top." },
  { sc: "river", cap: "Water is moving across the land here.", q: "Which landform is shown in the picture?", ch: ["A valley", "A river", "A mountain"], a: 1, def: "A river is water that moves and flows across the land." },
  { sc: "valley", cap: "This land is low and sits between two hills.", q: "Which landform is shown in the picture?", ch: ["A plateau", "A mountain", "A valley"], a: 2, def: "A valley is low land between two hills or mountains." },
  { sc: "quake", cap: "The ground shook and cracked here.", q: "Which event happened in this picture?", ch: ["A volcano erupted", "An earthquake shook the ground", "A river flooded"], a: 1, def: "An earthquake is when the ground shakes and can crack." },
  { sc: "volcano2", cap: "Hot lava and smoke are coming out of this mountain.", q: "Which event is shown in the picture?", ch: ["A volcano erupted", "An earthquake shook the ground", "A rainstorm flooded the land"], a: 0, def: "A volcano erupts when hot lava, ash, and smoke come out of a mountain." },
  { sc: "hillvalley", cap: "Two hills have low land between them.", q: "Which landform is shown in the picture?", ch: ["A mountain", "A valley", "A river"], a: 1, def: "Low land between two hills is a valley." },
  { sc: "plateau", cap: "This land is high and flat on top.", q: "Which landform is shown in the picture?", ch: ["A valley", "A plateau", "A river"], a: 1, def: "A plateau is high land with a flat top." },
  { sc: "stream", cap: "A small stream of water flows down the hill.", q: "Which landform is shown in the picture?", ch: ["A river", "A plateau", "A mountain"], a: 0, def: "Moving water, like a stream or river, is a river landform." },
  { sc: "flood", cap: "Water from the river covered the streets and yards.", q: "Which event happened in this picture?", ch: ["An earthquake shook the ground", "A volcano erupted", "A river flooded"], a: 2, def: "A flood is when water covers land that is usually dry." },
  { sc: "snowmtn", cap: "This tall landform has snow on its pointed top.", q: "Which landform is shown in the picture?", ch: ["A valley", "A mountain", "A river"], a: 1, def: "A mountain is tall land that rises high, often with a pointed top." },
];
for (const e of LE) {
  const ch = abc(e.ch); const ans = ch[e.a]; const ev = /event/.test(e.q);
  add({ sk: "land", kind: "mc", txt: e.q, say: `${e.cap} ${e.q}`, v: { k: "scene", sc: e.sc, cap: e.cap }, ch, ans,
    steps: [
      { t: e.cap, say: `Look at the picture and read the words. ${e.cap}`, v: { k: "scene", sc: e.sc } },
      { t: e.def, say: e.def },
      { t: ans, say: `So the ${ev ? "event" : "landform"} is ${stripL(ans).toLowerCase().replace(/^an? /, "a ")}. The answer is ${"ABC"[e.a]}.` },
    ] });
}

/* ================= MATH: homework sheet ================= */
// Day 1 Fact fluency (all 8 answers on her sheet are correct) + same-type extras
const FACTS: [number, number][] = [[10, 5], [13, 7], [8, 2], [19, 5], [12, 6], [18, 9], [17, 8], [13, 5], [9, 4], [16, 6], [14, 8], [15, 7], [18, 5], [7, 6], [16, 9], [14, 7], [9, 8], [15, 6], [17, 4], [12, 9]];
for (const [a, b] of FACTS) {
  const s = a + b; const need = 10 - (a % 10); const big = a % 10 === 0 ? b : a; const small = a % 10 === 0 ? a : b; const nd = 10 - (big % 10);
  const makeTen = big % 10 !== 0 && small > nd;
  const steps: St[] = makeTen
    ? [{ t: `${big} needs ${nd} to make 10`, say: `Use the make a ten strategy. ${big} needs ${nd} more to make 10.` }, { t: `${small} = ${nd} + ${small - nd}`, say: `Break ${small} into ${nd} and ${small - nd}.` }, { t: `${big} + ${nd} = ${big + nd}`, say: `Add ${nd} to ${big} to make ${big + nd}.` }, { t: `${big + nd} + ${small - nd} = ${s}`, say: `Now add the ${small - nd} that is left. ${big + nd} plus ${small - nd} is ${s}.`, v: { k: "line", a: big, b: small, op: "+", step: 2 } }]
    : [{ t: `${a} + ${b}`, say: `Count on from the bigger number.` }, { t: `${s}`, say: `${a} plus ${b} is ${s}.` }];
  add({ sk: "fact", kind: "num", op: "+", a, b, txt: `${a} + ${b} = ☐`, say: `${a} plus ${b}.`, ans: String(s), steps });
}
// Day 2 measuring tools + Day 8 inches
type TL = { thing: string; e: string; ch: string[]; a: string; why: string };
const TOOLS: TL[] = [
  { thing: "a football field", e: "🏈", ch: ["ruler", "yardstick", "measuring tape"], a: "measuring tape", why: "A football field is very long, about 100 yards. A long measuring tape can measure long distances." },
  { thing: "a computer", e: "💻", ch: ["ruler", "yardstick", "measuring tape"], a: "ruler", why: "A computer is small enough to measure with a ruler." },
  { thing: "a pencil", e: "✏️", ch: ["ruler", "yardstick", "measuring tape"], a: "ruler", why: "A pencil is small, so a ruler is the best tool." },
  { thing: "the length of a classroom", e: "🏫", ch: ["ruler", "yardstick", "measuring tape"], a: "yardstick", why: "A classroom is long. A yardstick is 1 yard long, so it is good for longer things." },
  { thing: "around a tree trunk", e: "🌳", ch: ["ruler", "yardstick", "measuring tape"], a: "measuring tape", why: "A measuring tape bends, so it can wrap around a tree trunk." },
  { thing: "a crayon", e: "🖍️", ch: ["ruler", "yardstick", "measuring tape"], a: "ruler", why: "A crayon is small, so a ruler is the best tool." },
  { thing: "your waist", e: "👗", ch: ["ruler", "yardstick", "measuring tape"], a: "measuring tape", why: "A measuring tape bends, so it can go around your waist." },
  { thing: "a book", e: "📕", ch: ["ruler", "yardstick", "measuring tape"], a: "ruler", why: "A book is small, so a ruler is the best tool." },
];
for (const t of TOOLS) add({ sk: "tool", kind: "mc", txt: `Which tool would you use to measure ${t.thing}?`, say: `Which tool would you use to measure ${t.thing}?`, v: { k: "emoji", e: t.e, label: t.thing }, ch: t.ch, ans: t.a,
  steps: [{ t: "📏 ruler: small things\n📏 yardstick: longer things (1 yard)\n🧵 measuring tape: long or around things", say: "A ruler measures small things. A yardstick is one yard long and measures longer things. A measuring tape is long and bends, so it can measure long things or go around things." }, { t: `${t.e} ${t.thing}`, say: t.why }, { t: t.a, say: `So the best tool is a ${t.a}.` }] });
const INCH: [string, string, boolean][] = [["a crayon", "🖍️", true], ["a pencil", "✏️", true], ["an eraser", "🧽", true], ["a toy car", "🚗", true], ["a book", "📕", true], ["a football field", "🏈", false], ["a swimming pool", "🏊‍♀️", false], ["a school building", "🏫", false], ["a road", "🛣️", false]];
for (const [thing, e, yes] of INCH) add({ sk: "tool", kind: "mc", txt: `Would you measure ${thing} in inches?`, say: `Would you measure ${thing} in inches?`, v: { k: "emoji", e, label: thing }, ch: ["Yes, inches", "No, feet or yards"], ans: yes ? "Yes, inches" : "No, feet or yards",
  steps: [{ t: "Inches are for small things", say: "Inches are small units. We use inches to measure small things, like a crayon, a pencil, or an eraser." }, { t: `${e} ${thing}`, say: yes ? `${thing[0].toUpperCase() + thing.slice(1)} is small, so we measure it in inches.` : `${thing[0].toUpperCase() + thing.slice(1)} is very big. We would use feet or yards.` }, { t: yes ? "Yes, inches" : "No, feet or yards", say: yes ? `Yes, we would measure ${thing} in inches.` : `No, we would not measure ${thing} in inches.` }] });
// Day 3 expanded form
const EXP = [562, 863, 123, 475, 391, 708, 640, 256, 834, 519, 982, 407];
const ex = (n: number) => { const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10; return [h * 100, t * 10, o].filter((x, i) => x !== 0 || false).join(" + "); };
for (const n of EXP) {
  const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10; const right = [h * 100, t * 10, o].filter((x) => x > 0).join(" + ");
  const wrong = [`${h} + ${t} + ${o}`, `${h * 100} + ${t} + ${o}`, `${h * 10} + ${t * 10} + ${o}`, `${h * 100} + ${o * 10} + ${t}`].filter((x) => x !== right);
  const ch = Array.from(new Set([right, ...wrong])).slice(0, 3);
  // rotate so correct isn't always first
  const k = n % ch.length; const chc = [...ch.slice(k), ...ch.slice(0, k)];
  add({ sk: "expf", kind: "mc", n, txt: `Write ${n} in expanded form.`, say: `Write ${n} in expanded form. Which shows ${n} in expanded form?`, v: { k: "pv", n }, ch: chc, ans: right,
    steps: [{ t: `${n}: ${h} hundreds, ${t} tens, ${o} ones`, say: `${n} has ${h} hundreds, ${t} tens, and ${o} ones.`, v: { k: "pv", n } }, { t: `${h} hundreds = ${h * 100}\n${t} tens = ${t * 10}\n${o} ones = ${o}`, say: `${h} hundreds is ${h * 100}. ${t} tens is ${t * 10}. ${o} ones is ${o}.`, v: { k: "blocks", h, t, o } }, { t: right, say: `Expanded form shows what each digit is worth: ${right.replace(/\+/g, "plus")}.` }] });
}
// Day 4 & 7 word problems (subtraction) — Sign Detective format: tap the sign first
type WP = { txt: string; op: "+" | "-"; a: number; b: number; why: string };
const WPS: WP[] = [
  { txt: "Joelle had 27 markers, but gave 12 markers to her friend. How many markers does Joelle have now?", op: "-", a: 27, b: 12, why: "Joelle gave some markers away, so she has fewer now. That means subtract." },
  { txt: "Bob works at McDonald's and he made 45 hamburgers. He sold 23 hamburgers. How many hamburgers does he have now?", op: "-", a: 45, b: 23, why: "Bob sold some hamburgers, so he has fewer now. That means subtract." },
  { txt: "Mia had 36 stickers. She gave 14 stickers to her sister. How many stickers does Mia have now?", op: "-", a: 36, b: 14, why: "Mia gave some stickers away, so she has fewer. Subtract." },
  { txt: "A baker made 52 cupcakes and sold 31. How many cupcakes are left?", op: "-", a: 52, b: 31, why: "Sold means some are gone, so there are fewer. Subtract." },
  { txt: "Lily has 28 beads. She found 15 more beads. How many beads does Lily have now?", op: "+", a: 28, b: 15, why: "Lily found more beads, so she has more now. Add." },
  { txt: "There were 63 birds in a tree. 21 birds flew away. How many birds are in the tree now?", op: "-", a: 63, b: 21, why: "Some birds flew away, so there are fewer. Subtract." },
  { txt: "Zoe read 25 pages on Monday and 17 pages on Tuesday. How many pages did she read in all?", op: "+", a: 25, b: 17, why: "In all means put the parts together. Add." },
  { txt: "A toy store had 48 dolls. It sold 26 dolls. How many dolls are left?", op: "-", a: 48, b: 26, why: "Sold means some are gone, so there are fewer. Subtract." },
  { txt: "Sam had 34 crayons. He gave 12 crayons to a friend. How many crayons does Sam have now?", op: "-", a: 34, b: 12, why: "Sam gave some crayons away, so he has fewer. Subtract." },
  { txt: "Elli picked 19 flowers. Her mom gave her 13 more flowers. How many flowers does Elli have now?", op: "+", a: 19, b: 13, why: "She got more flowers, so there are more now. Add." },
];
const nlSteps = (a: number, b: number, op: "+" | "-"): St[] => { const tens = Math.floor(b / 10) * 10, ones = b % 10; const mid = op === "+" ? a + tens : a - tens; const end = op === "+" ? a + b : a - b; const s = op === "+" ? "+" : "−";
  const out: St[] = []; if (tens) out.push({ t: `${a} ${s} ${tens} = ${mid}`, say: `Start at ${a} on the open number line. Jump ${op === "+" ? "forward" : "back"} ${tens} to ${mid}.`, v: { k: "line", a, b, op, step: 1 } });
  if (ones) out.push({ t: `${mid} ${s} ${ones} = ${end}`, say: `Then jump ${op === "+" ? "forward" : "back"} ${ones} more to ${end}.`, v: { k: "line", a, b, op, step: 2 } });
  out.push({ t: `${a} ${s} ${b} = ${end}`, say: `So ${a} ${op === "+" ? "plus" : "minus"} ${b} is ${end}.`, v: { k: "line", a, b, op, step: 2 } }); return out; };
for (const w of WPS) { const ans = w.op === "+" ? w.a + w.b : w.a - w.b;
  add({ sk: "wp", kind: "sign", op: w.op, a: w.a, b: w.b, ask: "word", txt: w.txt, say: w.txt, ans: String(ans), steps: [{ t: w.op === "+" ? "What happens? More → ADD" : "What happens? Some are taken away → SUBTRACT", say: `Think about what is happening in the story. ${w.why}`, v: { k: "sign", op: w.op } }, ...nlSteps(w.a, w.b, w.op)] }); }
// Day 5 three addends
const THREE: [number, number, number][] = [[12, 34, 67], [23, 15, 41], [36, 22, 18], [45, 13, 27], [11, 28, 35], [24, 36, 19], [52, 16, 21], [33, 27, 14]];
for (const [a, b, c] of THREE) { const s1 = a + b, s = s1 + c;
  add({ sk: "three", kind: "num", txt: `What is ${a} + ${b} + ${c}?`, say: `What is ${a} plus ${b} plus ${c}?`, ans: String(s),
    steps: [{ t: `${a} + ${b} = ${s1}`, say: `Add two numbers first. ${a} plus ${b} is ${s1}.`, v: { k: "three", a, b, c, step: 1 } }, { t: `${s1} + ${c} = ${s}`, say: `Now add the last number. ${s1} plus ${c} is ${s}.`, v: { k: "three", a, b, c, step: 2 } }, { t: `${a} + ${b} + ${c} = ${s}`, say: `So the answer is ${s}.` }] });
}
// Day 6 patterns
type PT = { seq: number[]; rule: number; next: number[] };
const PATS: PT[] = [[25, 75], [10, 20], [30, 60], [5, 55], [15, 65], [40, 90], [35, 85], [20, 70], [50, 100], [12, 22]].map(([a, b]) => { const r = b - a; return { seq: [a, b], rule: r, next: [b + r, b + 2 * r] }; });
for (const p of PATS) { const ans = p.next.join(", "); const r = p.rule;
  const wrong = [p.next.map((x) => x + 25).join(", "), [p.seq[1] + 10, p.seq[1] + 20].join(", "), p.next.map((x) => x - 10).join(", ")].filter((x) => x !== ans);
  const ch = Array.from(new Set([ans, ...wrong])).slice(0, 3); const k = p.seq[0] % ch.length; const chc = [...ch.slice(k), ...ch.slice(0, k)];
  add({ sk: "patt", kind: "mc", txt: `What are the next numbers in the pattern?   ${p.seq.join(", ")}, ____, ____`, say: `What are the next numbers in the pattern? ${p.seq.join(", ")}...`, v: { k: "seq", seq: [...p.seq, p.next[0], p.next[1]], miss: [2, 3] }, ch: chc, ans,
    steps: [{ t: `${p.seq[0]} → ${p.seq[1]}  is +${r}`, say: `Find the rule. From ${p.seq[0]} to ${p.seq[1]} we add ${r}.`, v: { k: "hops", pts: p.seq, step: 1, op: "+" } }, { t: `${p.seq[1]} + ${r} = ${p.next[0]}`, say: `Use the same rule again. ${p.seq[1]} plus ${r} is ${p.next[0]}.`, v: { k: "hops", pts: [...p.seq, p.next[0]], step: 2, op: "+" } }, { t: `${p.next[0]} + ${r} = ${p.next[1]}`, say: `And again. ${p.next[0]} plus ${r} is ${p.next[1]}. The next numbers are ${p.next[0]} and ${p.next[1]}.`, v: { k: "hops", pts: [...p.seq, ...p.next], step: 3, op: "+" } }] });
}
// Day 9 open number line
const NL: [number, number][] = [[64, 21], [53, 34], [46, 23], [72, 15], [38, 41], [65, 27], [57, 32], [29, 46]];
for (const [a, b] of NL) add({ sk: "nl", kind: "num", op: "+", a, b, txt: `Use a number line to add ${a} + ${b}.`, say: `Use a number line to add ${a} plus ${b}.`, ans: String(a + b), v: { k: "nlblank" },
  steps: [{ t: `Start at ${a}`, say: `Draw an open number line and start at ${a}.`, v: { k: "line", a, b, op: "+", step: 0 } }, ...nlSteps(a, b, "+")] });

/* ================= SPELLING: Cycle 62 & 63 ================= */
const heartStep = (c: CW): St => ({ t: `❤️ Heart word: ${c.w}`, say: `This is a heart word. ${c.trick || ""} Learn the tricky part by heart.`, v: { k: "heart", w: c.w } });
const patName = (p: string) => p;
for (const c of CYCLE) {
  const suf = c.heart ? "" : c.pat;
  add({ sk: "cyc", kind: "spell", word: c.w, txt: "Spell the word you hear.", say: spellSay(c), ans: c.w, ask: "cyc" + c.cyc,
    steps: [{ t: c.sent, say: `Listen to the word in a sentence. ${c.sent}` }, c.heart ? heartStep(c) : { t: `${c.w.slice(0, c.w.length - suf.length)} + ${suf}`, say: `Listen for the ending. ${c.w} ends with ${suf.split("").join(" ")}.` }, { t: c.w.split("").join(" "), say: `${c.w} is spelled ${letters(c.w)}.`, v: { k: "letters", w: c.w } }] });
}
// Pattern sort: -able / -ible (cycle 62) and -cal / -cle / -al (cycle 63)
const SORT_WHY: Record<string, string> = { "-able": "Able is a real word, so many words use a-b-l-e.", "-ible": "Ible is not a word by itself. Some words use i-b-l-e, and you learn them by practice.", "-cal": "Cal is spelled c-a-l.", "-cle": "Cle is spelled c-l-e.", "-al": "Some words end with just a-l." };
for (const c of CYCLE.filter((x) => !x.heart)) {
  const bins = c.cyc === 62 ? ["-able", "-ible"] : ["-cal", "-cle", "-al"];
  add({ sk: "sort", kind: "mc", word: c.w, txt: `Sort the word by its spelling pattern. Which ending does ${c.w} have?`, say: `Sort the word by its spelling pattern. Which ending does ${c.w} have?`, v: { k: "letters", w: c.w, hl: Array.from({ length: c.pat.length }, (_, i) => c.w.length - c.pat.length + i) }, ch: bins, ans: c.pat,
    steps: [{ t: c.w, say: `Look at the end of the word ${c.w}.`, v: { k: "letters", w: c.w } }, { t: `ending: ${c.pat}`, say: `The ending is ${c.pat.split("").join(" ")}. ${SORT_WHY[c.pat]}` }, { t: `Sort it into ${c.pat}`, say: `So ${c.w} goes in the ${c.pat} group.` }] });
}
// Heart words: hear & spell + missing-letter pick
const HEART_BLANK: Record<string, [string, string[], string]> = { area: ["ar_a", ["e", "a", "i"], "e"], sign: ["si_n", ["g", "n", "c"], "g"], business: ["b_siness", ["u", "i", "e"], "u"], though: ["th___gh", ["ough", "ow", "o"], "ough"], guess: ["g__ss", ["ue", "e", "u"], "ue"], laugh: ["la___h", ["ugh", "f", "gh"], "ugh"], through: ["thr___gh", ["ough", "u", "oo"], "ough"] };
for (const c of CYCLE.filter((x) => x.heart)) {
  add({ sk: "heart", kind: "spell", word: c.w, txt: "❤️ Heart word! Spell the word you hear.", say: spellSay(c), ans: c.w, steps: [heartStep(c), { t: c.w.split("").join(" "), say: `${c.w} is spelled ${letters(c.w)}.`, v: { k: "heart", w: c.w } }] });
  const [blank, opts, ans] = HEART_BLANK[c.w];
  add({ sk: "heart", kind: "mc", word: c.w, txt: `❤️ Fill in the heart word:  ${blank.split("_").join("＿")}`, say: `Fill in the heart word, ${c.w}.`, ch: opts, ans, steps: [heartStep(c), { t: c.w, say: `${c.w} is spelled ${letters(c.w)}. The missing part is ${ans.split("").join(" ")}.`, v: { k: "heart", w: c.w } }] });
}
// Rainbow write & color write (interactive, one word each)
const RBW_WORDS = ["feasible", "horrible", "though", "business", "skeptical", "obstacle", "through", "bicycle", "invisible", "guess"];
for (const w of RBW_WORDS) { const c = CBY[w];
  add({ sk: "rbw", kind: "rainbow", word: w, txt: `🌈 Rainbow Write: write ${w}. Every time you get it right, a new rainbow color!`, say: `Rainbow Write! Write the word ${w} three times.`, ans: w,
    steps: [{ t: w, say: `Look at the word: ${w}. Say it slowly.`, v: { k: "letters", w } }, c.heart ? heartStep(c) : { t: `ending: ${c.pat}`, say: `${w} ends with ${c.pat.split("").join(" ")}.` }, { t: w.split("").join(" "), say: `${w} is spelled ${letters(c.w)}. Tap the letters in order.`, v: { k: "letters", w } }] });
}
for (const c of CYCLE) {
  add({ sk: "cv", kind: "cv", word: c.w, txt: `🖍️ Color Write: tap each letter. Blue = consonant, pink = vowel.`, say: `Color Write! Color the consonants blue and the vowels pink in the word ${c.w}.`, ans: c.vow.join(","),
    steps: [{ t: "Vowels: a e i o u (and y sometimes)", say: "The vowels are a, e, i, o, u, and sometimes y. Every other letter is a consonant." }, { t: c.w, say: `Find the vowels in ${c.w}. The vowels are ${c.vow.map((i) => c.w[i]).join(", ")}.`, v: { k: "cv", w: c.w, vow: c.vow, show: true } }, { t: "Consonants = blue · Vowels = pink", say: `Color the vowels pink and the consonants blue.` + (c.trick ? " " + c.trick : ""), v: { k: "cv", w: c.w, vow: c.vow, show: true } }] });
}


/* ---------- Learn It lessons for the priority areas ---------- */
import { LESSONS, LBY } from "./lessons";
const SC = (sc: string, cap?: string) => ({ k: "scene", sc, cap });
LESSONS.push(
  { sk: "esq", title: "Asking Good Questions", s: [
    { t: "Look at the picture.\nRead the words under it.", say: "First, look at the picture. Then read the words under the picture. They tell you what happened.", v: SC("treehouse", "Look at this tree. What happened to it?") },
    { t: "Cause = WHY it happened\nEffect = WHAT happens next", say: "A cause is why something happened. An effect is what happens next, because of it." },
    { t: "Read the question.\nDoes it ask for the cause or the effect?", say: "Now read the question. Does it want to know why it happened, the cause? Or what happens next, the effect?" },
    { t: "❓ Pick the question that helps you figure out the cause or the effect.", say: "Then check each choice. Pick the question that helps you figure out the cause or the effect. Skip choices about cleaning up, colors, or who did it, if they don't help." }],
    tr: { q: "Which question could you ask to help you determine what happened to the tree?", ch: ["A) What animals live near the tree that could have caused this?", "B) What was the weather like recently?", "C) Will the tree live?"], ans: "B) What was the weather like recently?", say: "Your turn! Which question could you ask to help you determine what happened to the tree?" } },
  { sk: "land", title: "Landforms & Events", s: [
    { t: "⛰️ A mountain is tall land that rises high above the land around it.", say: "A mountain is tall land that rises high above the land around it.", v: SC("mountain") },
    { t: "🏞️ A valley is low land between two hills.", say: "A valley is low land between two hills or mountains.", v: SC("valley", "This land is low and sits between two hills.") },
    { t: "🌊 A river is water moving across the land.", say: "A river is water that moves and flows across the land.", v: SC("river", "Water is moving across the land here.") },
    { t: "🏚️ An earthquake shakes and cracks the ground.\n🌋 A volcano erupts with hot lava and smoke.", say: "An earthquake is when the ground shakes and can crack. A volcano erupts when hot lava and smoke come out of a mountain.", v: SC("volcano2", "Hot lava and smoke are coming out of this mountain.") }],
    tr: { q: "This land is low and sits between two hills. Which landform is it?", ch: ["A) A plateau", "B) A mountain", "C) A valley"], ans: "C) A valley", say: "Your turn! This land is low and sits between two hills. Which landform is it?" } },
  { sk: "fact", title: "Fact Fluency: Make a Ten", s: [
    { t: "19 + 5", say: "Let's add 19 plus 5. Use the make a ten strategy." },
    { t: "19 needs 1 to make 20", say: "19 needs 1 more to make 20." },
    { t: "5 = 1 + 4", say: "Break 5 into 1 and 4." },
    { t: "19 + 1 = 20, then 20 + 4 = 24", say: "Add 1 to 19 to make 20. Then add the 4 that is left. 20 plus 4 is 24." }],
    tr: { q: "18 + 9 = ?", ch: ["27", "26", "17"], ans: "27", say: "Your turn! 18 plus 9." } },
  { sk: "tool", title: "Measuring Tools", s: [
    { t: "📏 Ruler: small things, like a pencil or a computer", say: "A ruler measures small things, like a pencil, a crayon, or a computer." },
    { t: "📐 Yardstick: 1 yard long, for longer things", say: "A yardstick is one yard long. It is good for longer things, like a classroom." },
    { t: "🧵 Measuring tape: long, and it bends", say: "A measuring tape is long and it bends. It can measure very long things, or go around things like a tree trunk." },
    { t: "Inches are for small things", say: "We measure small things in inches, like a crayon, a pencil, and an eraser." }],
    tr: { q: "Which tool would you use to measure a pencil?", ch: ["ruler", "yardstick", "measuring tape"], ans: "ruler", say: "Your turn! Which tool would you use to measure a pencil?" } },
  { sk: "expf", title: "Expanded Form", s: [
    { t: "562 = 5 hundreds, 6 tens, 2 ones", say: "Look at 562. It has 5 hundreds, 6 tens, and 2 ones.", v: { k: "pv", n: 562 } },
    { t: "5 hundreds = 500", say: "5 hundreds is worth 500.", v: { k: "blocks", h: 5, t: 6, o: 2 } },
    { t: "6 tens = 60,  2 ones = 2", say: "6 tens is worth 60, and 2 ones is 2." },
    { t: "562 = 500 + 60 + 2", say: "Expanded form shows what each digit is worth. 562 equals 500 plus 60 plus 2." }],
    tr: { q: "Which shows 863 in expanded form?", ch: ["800 + 60 + 3", "8 + 6 + 3", "800 + 6 + 3"], ans: "800 + 60 + 3", say: "Your turn! Which shows 863 in expanded form?" } },
  { sk: "wp", title: "Story Problems: Find the Sign", s: [
    { t: "🕵️‍♀️ Look for action words!", say: "Detective rule: look for action words in the story. They tell you the sign." },
    { t: "gave, sold, flew away, left → take away → minus", say: "Words like gave, sold, flew away, and left mean some are taken away. That means minus.", v: { k: "sign", op: "-" } },
    { t: "Joelle had 27 markers, but gave 12 to her friend.", say: "Joelle had 27 markers, but gave 12 markers to her friend. Gave means take away, so we subtract." },
    { t: "27 − 10 = 17,  17 − 2 = 15", say: "Start at 27 on the open number line. Jump back 10 to 17. Then jump back 2 more to 15. Joelle has 15 markers now.", v: { k: "line", a: 27, b: 12, op: "-", step: 2 } }],
    tr: { q: "Bob made 45 hamburgers. He sold 23. How many does he have now?", ch: ["22", "68", "23"], ans: "22", say: "Your turn! Bob made 45 hamburgers. He sold 23. How many hamburgers does he have now?" } },
  { sk: "patt", title: "Patterns", s: [
    { t: "25, 75, ____, ____", say: "Here is a pattern. 25, 75. What are the next numbers?", v: { k: "seq", seq: [25, 75, 0, 0], miss: [2, 3] } },
    { t: "25 → 75 is +50", say: "Find the rule. From 25 to 75, we add 50. Count by tens: 25, 35, 45, 55, 65, 75. That is 50 more.", v: { k: "hops", pts: [25, 75], step: 1, op: "+" } },
    { t: "75 + 50 = 125", say: "Use the same rule again. 75 plus 50 is 125.", v: { k: "hops", pts: [25, 75, 125], step: 2, op: "+" } },
    { t: "125 + 50 = 175", say: "And again. 125 plus 50 is 175. The next numbers are 125 and 175.", v: { k: "hops", pts: [25, 75, 125, 175], step: 3, op: "+" } }],
    tr: { q: "30, 60, ____, ____   What comes next?", ch: ["90, 120", "70, 80", "80, 100"], ans: "90, 120", say: "Your turn! 30, 60. What are the next numbers?" } },
  { sk: "nl", title: "Open Number Line", s: [
    { t: "Use a number line to add 64 + 21.", say: "Let's use an open number line to add 64 plus 21." },
    { t: "Start at 64", say: "Start at 64 on the open number line.", v: { k: "line", a: 64, b: 21, op: "+", step: 0 } },
    { t: "Jump +20 → 84", say: "Break 21 into 20 and 1. Jump forward 20 to 84.", v: { k: "line", a: 64, b: 21, op: "+", step: 1 } },
    { t: "Jump +1 → 85", say: "Then jump forward 1 more to 85. So 64 plus 21 is 85.", v: { k: "line", a: 64, b: 21, op: "+", step: 2 } }],
    tr: { q: "Use a number line to add 53 + 34.", ch: ["87", "86", "19"], ans: "87", say: "Your turn! Use a number line to add 53 plus 34." } },
  { sk: "cyc", title: "Cycle 62 & 63 Words", s: [
    { t: "Cycle 62 endings: -able and -ible", say: "In Cycle 62, many words end with able or ible. Listen for the ending.", v: { k: "letters", w: "adorable", hl: [4, 5, 6, 7] } },
    { t: "Cycle 63 endings: -cal, -cle, -al", say: "In Cycle 63, many words end with cal, cle, or al.", v: { k: "letters", w: "bicycle", hl: [5, 6] } },
    { t: "❤️ Heart words: learn the tricky part by heart", say: "Heart words have a tricky part that you learn by heart, like the silent g in sign.", v: { k: "heart", w: "sign" } },
    { t: "though · through · sign · guess · laugh", say: "though, through, sign, guess, laugh. Say each word, then spell it out loud." }],
    tr: { q: "Which ending does horrible have?", ch: ["-able", "-ible"], ans: "-ible", say: "Your turn! Which ending does horrible have?" } },
);

// same grammar fix as bank.ts ("1 hundreds" -> "1 hundred"), applied to the new priority questions
const fixP = (s: string) => s.replace(/\b1 (ones|tens|hundreds)\b/g, (_m, p) => "1 " + p.slice(0, -1));
for (const q of BANK) { if (!PRIO_SKILLS.includes(q.sk)) continue; q.txt = fixP(q.txt); if (q.say) q.say = fixP(q.say); q.steps.forEach((st) => { st.t = fixP(st.t); st.say = fixP(st.say); }); if (q.ch) q.ch = q.ch.map(fixP); q.ans = fixP(q.ans); }
for (const l of LESSONS) { if (!PRIO_SKILLS.includes(l.sk)) continue; l.s.forEach((x) => { x.t = fixP(x.t); x.say = fixP(x.say); }); }
LESSONS.forEach((l) => { LBY[l.sk] = l; });
