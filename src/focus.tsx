// v4.3: Priority practice (Elli's December homework) + Homework Focus mode.
import { useState } from "react";
import type { ReactNode } from "react";
import { btn, card, INK, DEEP, PINK, LAV } from "./data";
import { say, sayWord, S } from "./voice";
import { BANK, SKILLS } from "./bank";
import { LBY } from "./lessons";
import { CYCLE, PRIO_AREAS } from "./priority";

export const FOCUS_WELCOME = S("Hi Elli! It's homework time! Pick Science, Math, or Spelling, and let's practice together.");
export const PRIO_INTRO = S("This is your priority practice, Elli! It's your homework for this week.");

type Area = "sci" | "math" | "spell";
const skillOf = (k: string) => SKILLS.find((s) => s.id === k)!;
const count = (k: string) => BANK.filter((q) => q.sk === k).length;

export function CycleList(p: { cyc: 62 | 63 }) {
  const list = CYCLE.filter((c) => c.cyc === p.cyc);
  return <div data-cycle={p.cyc} style={{ marginTop: 8 }}><div style={{ fontWeight: 900, color: DEEP, fontSize: 17 }}>{p.cyc === 62 ? "🐝 Cycle 62 Word List · Week of Nov. 30" : "🦋 Cycle 63 Word List · Week of Dec. 7"}</div>
    <div style={{ fontSize: 12, marginBottom: 4 }}>Tap a word to hear it. ❤️ = heart word (learn the tricky part by heart)</div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6 }}>{list.map((c) => <button key={c.w} data-cycle-word={c.w} onClick={() => sayWord(c.w)} style={{ ...btn("#fff"), color: INK, border: c.heart ? "3px solid #ef5350" : "3px solid #ffc1e3", padding: "8px 2px", fontSize: 16 }}>{c.heart ? "❤️" : ""}{c.w}</button>)}</div></div>;
}

export function PriorityHome(p: { focus: boolean; stars: number; onArea: (a: Area) => void; grown: ReactNode; onCastle?: () => void }) {
  return <div data-prio-home="1" style={{ padding: "10px 14px" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><div style={{ fontWeight: 800, color: DEEP }}>⭐ {p.stars}</div><div data-focus-grown="1">{p.grown}</div></div>
    <div style={{ textAlign: "center", margin: "6px 0 10px" }}><div style={{ fontSize: 46, lineHeight: 1 }}>🦄👑</div><div style={{ fontSize: 24, fontWeight: 900, color: DEEP, textShadow: "0 2px 0 #fff" }}>Princess Elli's Sparkle Castle</div></div>
    <div style={{ ...card, background: "linear-gradient(160deg,#fff,#ffe4f1 60%,#f3e5ff)", textAlign: "center" }}>
      <div style={{ display: "inline-block", background: DEEP, color: "#fff", borderRadius: 14, padding: "3px 12px", fontWeight: 900, fontSize: 13, letterSpacing: 1 }}>⭐ PRIORITY PRACTICE ⭐</div>
      <div style={{ fontSize: 28, fontWeight: 900, color: DEEP, margin: "6px 0 2px" }}>This week's homework</div>
      <div style={{ fontSize: 14, marginBottom: 10 }}>Week of Nov. 30 – Dec. 11 · Spelling due Dec. 11</div>
      {PRIO_AREAS.map((a) => <button key={a.k} data-prio-area={a.k} onClick={() => p.onArea(a.k)} style={{ ...btn(a.c, true), width: "100%", textAlign: "left", display: "flex", alignItems: "center", gap: 12, margin: "6px 0" }}>
        <span style={{ fontSize: 42 }}>{a.e}</span><span><span style={{ fontSize: 22 }}>{a.name}</span><br /><span style={{ fontSize: 13, fontWeight: 600 }}>{a.k === "sci" ? "Asking good questions · landforms & events" : a.k === "math" ? "Fact fluency · measuring · expanded form · stories · patterns · number line" : "Hear & spell · pattern sort · heart words · rainbow & color write"}</span></span></button>)}
      <div style={{ textAlign: "center", marginTop: 8 }}><button onClick={() => say(FOCUS_WELCOME)} style={{ ...btn(LAV), fontSize: 14, padding: "6px 12px" }}>🔊 Hi Elli!</button></div>
    </div>
    {!p.focus && p.onCastle && <div style={{ textAlign: "center", marginTop: 12 }}><button onClick={p.onCastle} style={{ ...btn(LAV), fontSize: 15 }}>🏰 Back to the castle</button></div>}
  </div>;
}

export function PriorityArea(p: { area: Area; prog: { items: Record<string, { flag: boolean }>; sk: Record<string, { rec: number[] }>; lessons: Record<string, { done: boolean }> }; onBack: () => void; onStart: (title: string, ids: string[], kind: "practice" | "sign") => void; pick: (skills: string[], n: number) => string[]; onLesson: (sk: string) => void; grown: ReactNode; focus: boolean }) {
  const a = PRIO_AREAS.find((x) => x.k === p.area)!;
  const stat = (k: string) => { const s = p.prog.sk[k]; const acc = s && s.rec.length ? Math.round((100 * s.rec.reduce((x, y) => x + y, 0)) / s.rec.length) : -1; const fl = BANK.filter((q) => q.sk === k && p.prog.items[q.id] && p.prog.items[q.id].flag).length; return (acc >= 0 ? acc + "%" : "new") + (fl ? ` · 🔁${fl}` : ""); };
  const row = (k: string, label?: string, desc?: string) => { const s = skillOf(k); return <button key={k} data-prio-skill={k} onClick={() => p.onStart(label || s.name, p.pick([k], k === "rbw" ? 3 : k === "cv" ? 6 : 10), k === "wp" ? "sign" : "practice")} style={{ ...btn("#fff"), color: INK, border: "3px solid #ffc1e3", width: "100%", textAlign: "left", margin: "4px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}><span>{s.icon} {label || s.name}<br /><span style={{ fontSize: 12, fontWeight: 600 }}>{desc || s.std}</span></span><span style={{ fontSize: 13 }}>{stat(k)}</span></button>; };
  const lesson = (k: string) => { const l = LBY[k]; if (!l) return null; const w = p.prog.lessons[k]; return <button key={"l" + k} data-prio-lesson={k} onClick={() => p.onLesson(k)} style={{ ...btn("linear-gradient(135deg,#4fc3f7,#9575cd)"), width: "100%", textAlign: "left", margin: "4px 0", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 16 }}><span>📚 Learn It: {l.title}</span><span style={{ fontSize: 13 }}>{w && w.done ? "✓ watched" : "▶ watch"}</span></button>; };
  return <div data-prio-screen={p.area} style={{ padding: 14 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}><button data-prio-back="1" onClick={p.onBack} style={{ ...btn(LAV), padding: "6px 12px", fontSize: 15 }}>⬅ Priority practice</button>{p.focus && p.grown}</div>
    <div style={card}><div style={{ fontSize: 26, fontWeight: 900, color: DEEP }}>{a.e} {a.name}</div>
      <button data-prio-mix={p.area} onClick={() => p.onStart(a.name + " mix", p.pick(a.skills, 10), "practice")} style={{ ...btn(a.c, true), width: "100%", margin: "8px 0" }}>✨ Mix it up (10)</button>
      {p.area === "sci" && <>{lesson("esq")}{row("esq")}{lesson("land")}{row("land")}</>}
      {p.area === "math" && <>
        <div style={{ fontWeight: 900, color: DEEP, margin: "8px 0 2px" }}>📄 Your math homework sheet, day by day</div>
        {row("fact", "Day 1 · Fact Fluency", "10 + 5, 13 + 7, 8 + 2, 19 + 5, 12 + 6, 18 + 9, 17 + 8, 13 + 5 + more")}
        {lesson("fact")}
        {row("tool", "Day 2 & 8 · Measuring Tools", "ruler, yardstick, measuring tape · things measured in inches")}
        {lesson("tool")}
        {row("expf", "Day 3 · Expanded Form", "562, 863, 123 + more")}
        {lesson("expf")}
        {row("wp", "Day 4 & 7 · Story Problems (Sign Detective)", "Joelle 27 − 12 markers · Bob 45 − 23 hamburgers")}
        {lesson("wp")}
        {row("three", "Day 5 · Adding 3 Numbers", "12 + 34 + 67 + more")}
        {row("patt", "Day 6 · Patterns", "25, 75, ____, ____ + more")}
        {lesson("patt")}
        {row("nl", "Day 9 · Number Line", "Use a number line to add 64 + 21 + more")}
        {lesson("nl")}</>}
      {p.area === "spell" && <>{lesson("cyc")}
        {row("cyc", "Practice Spelling Test", "Hear the word, then spell it · Cycle 62 & 63")}
        {row("sort", "Sort by Spelling Pattern", "-able / -ible · -cal / -cle / -al")}
        {row("heart", "Heart Words", "area, sign, business, though, guess, laugh, through")}
        {row("rbw", "Rainbow Write", "Write the word in the colors of the rainbow")}
        {row("cv", "Color Write", "Blue for consonants, pink for vowels")}
        <CycleList cyc={62} /><CycleList cyc={63} /></>}
    </div></div>;
}
