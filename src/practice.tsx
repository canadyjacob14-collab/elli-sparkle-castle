// v4.3: interactive spelling activities from the Cycle Words choice board — Rainbow Write and Color Write (consonant/vowel).
import { useState } from "react";
import { btn, INK, DEEP, PINK, LAV } from "./data";
import { say, sayWord, S } from "./voice";
import { CBY } from "./priority";

export const RAINBOW = ["#e53935", "#fb8c00", "#fdd835", "#43a047", "#1e88e5", "#8e24aa"];
export const CV_CON = "#1e88e5", CV_VOW = "#ec407a";
const ROWS = 5;
const NEXT_ROW = [S("Great! Now write it again in orange."), S("Great! Now write it again in yellow."), S("Great! Now write it again in green."), S("Great! Now write it again in blue."), S("Great! Now write it again in purple.")]; // the worksheet says "Rainbow Write" in the colors of the rainbow: one word per rainbow color
const ALPHA = "abcdefghijklmnopqrstuvwxyz".split("");

type Rec = (ok: boolean) => void;

/* ---------- Rainbow Write: spell the word with letter tiles, 5 rainbow rows ---------- */
export function RainbowWrite(p: { word: string; done: boolean; onWrong: () => void; onRow: (rows: number) => void; onFinish: () => void }) {
  const w = p.word; const [rows, setRows] = useState<string[]>([]); const [cur, setCur] = useState(""); const [bad, setBad] = useState(false);
  const tiles = (() => { const ls = Array.from(new Set(w.split(""))); let k = 0; while (ls.length < Math.min(12, w.length + 3)) { const c = ALPHA[(w.charCodeAt(k % w.length) * 7 + k * 3) % 26]; if (!ls.includes(c)) ls.push(c); k++; } return ls.sort((a, b) => ((a.charCodeAt(0) * 5 + w.length) % 11) - ((b.charCodeAt(0) * 5 + w.length) % 11)); })();
  const check = () => {
    if (p.done) return;
    if (cur.toLowerCase() === w) { const nr = [...rows, cur.toLowerCase()]; setRows(nr); setCur(""); setBad(false); p.onRow(nr.length); if (nr.length >= ROWS) p.onFinish(); else say(NEXT_ROW[nr.length - 1] || NEXT_ROW[4]); }
    else { setBad(true); p.onWrong(); }
  };
  const rowView = (txt: string, i: number, active: boolean) => <div key={i} data-rbw-row={i} style={{ display: "flex", alignItems: "center", gap: 6, margin: "4px 0" }}>
    <span style={{ width: 22, height: 22, borderRadius: 11, background: RAINBOW[i], display: "inline-block", border: "2px solid #fff", boxShadow: "0 0 0 1px #ddd" }} />
    <div style={{ flex: 1, minHeight: 40, borderBottom: `5px solid ${RAINBOW[i]}`, fontSize: 28, fontWeight: 900, letterSpacing: 3, color: txt ? RAINBOW[i] : "#ccc", textAlign: "left", paddingLeft: 8, background: active ? "#fff8fc" : "transparent", borderRadius: 8 }}>{txt || (active ? "" : "")}{active && <span style={{ opacity: 0.4 }}>|</span>}</div></div>;
  return <div data-rainbow="1">
    <div style={{ textAlign: "center", fontSize: 15, fontWeight: 800, color: DEEP }}>🌈 Rainbow Write · row {Math.min(rows.length + 1, ROWS)} of {ROWS}</div>
    {Array.from({ length: ROWS }).map((_, i) => rowView(i < rows.length ? rows[i] : i === rows.length ? cur : "", i, i === rows.length && !p.done))}
    {!p.done && <>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 6, marginTop: 8 }}>{tiles.map((c) => <button key={c} data-rbw-tile={c} onClick={() => { if (cur.length < w.length + 2) setCur(cur + c); setBad(false); }} style={{ ...btn("#fff"), color: INK, border: "3px solid #ffc1e3", padding: "8px 0", width: 44, fontSize: 24 }}>{c}</button>)}</div>
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 8 }}><button onClick={() => setCur(cur.slice(0, -1))} style={{ ...btn(LAV), padding: "8px 14px" }}>⌫</button><button onClick={() => sayWord(w)} style={{ ...btn(LAV), padding: "8px 14px", fontSize: 15 }}>🔊 Hear it</button><button data-rbw-check="1" onClick={check} style={{ ...btn("#43a047"), padding: "8px 16px" }}>✓ Check</button></div>
      {bad && <div style={{ textAlign: "center", fontWeight: 900, color: DEEP, marginTop: 6 }}>Not yet 💗 Look at the letters and try this row again.</div>}
    </>}
  </div>;
}

/* ---------- Color Write: tap each letter to color it consonant (blue) or vowel (pink) ---------- */
export function ColorWrite(p: { word: string; done: boolean; onWrong: () => void; onFinish: () => void }) {
  const c = CBY[p.word]; const w = p.word; const [col, setCol] = useState<(0 | 1 | 2)[]>(w.split("").map(() => 0)); const [checked, setChecked] = useState<boolean[] | null>(null);
  const tap = (i: number) => { if (p.done) return; setCol((x) => x.map((v, k) => (k === i ? (((v + 1) % 3) as 0 | 1 | 2) : v))); setChecked(null); };
  const check = () => {
    if (p.done) return; const ok = w.split("").map((_, i) => col[i] !== 0 && (col[i] === 2) === (c ? c.vow.includes(i) : "aeiou".includes(w[i])));
    setChecked(ok); if (ok.every(Boolean)) p.onFinish(); else p.onWrong();
  };
  return <div data-cv="1" style={{ textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", gap: 14, fontWeight: 800, fontSize: 15, margin: "4px 0 8px" }}><span><span style={{ display: "inline-block", width: 16, height: 16, borderRadius: 8, background: CV_CON, verticalAlign: "middle" }} /> consonant</span><span><span style={{ display: "inline-block", width: 16, height: 16, borderRadius: 8, background: CV_VOW, verticalAlign: "middle" }} /> vowel (a e i o u, sometimes y)</span></div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 5 }}>{w.split("").map((ch, i) => <button key={i} data-cv-letter={i} data-cv-col={col[i]} onClick={() => tap(i)} style={{ width: 44, height: 56, borderRadius: 12, fontSize: 30, fontWeight: 900, fontFamily: "inherit", color: col[i] ? "#fff" : INK, background: col[i] === 1 ? CV_CON : col[i] === 2 ? CV_VOW : "#fff", border: checked && !checked[i] ? "4px solid #ffb300" : "3px solid #ffc1e3" }}>{ch}</button>)}</div>
    <div style={{ fontSize: 13, marginTop: 6, opacity: 0.8 }}>Tap a letter to change its color: white → blue → pink.</div>
    {!p.done && <div style={{ marginTop: 8 }}><button data-cv-check="1" onClick={check} style={btn("#43a047")}>✓ Check my colors</button></div>}
    {checked && !checked.every(Boolean) && !p.done && <div style={{ fontWeight: 900, color: DEEP, marginTop: 6 }}>Look at the yellow boxes 💗 Is it a vowel or a consonant?</div>}
  </div>;
}
