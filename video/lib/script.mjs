// Reads the English narration table of docs/video-90s.md and turns it into acts and caption chunks.
// 台本 docs/video-90s.md の英語の原稿の表を読み、幕と字幕の単位に分ける。
// The script is never edited from here: change the doc and rebuild.
import { readFileSync } from 'node:fs';

/** Act keys in the order of the video. Matched against the "Act" column. */
export const ACT_KEYS = [
  ['title', /title/i],
  ['problem', /problem/i],
  ['how', /how it works/i],
  ['cad', /cad/i],
  ['factory', /factory/i],
  ['return', /return/i],
  ['team', /team/i],
  ['closing', /closing/i],
];

const toSec = (mmss) => {
  const [m, s] = mmss.trim().split(':').map(Number);
  return m * 60 + s;
};

/**
 * The narration table is the first Markdown table whose header has Time, Act and Narration columns
 * (the English one; the Japanese table's header is in Japanese). Other columns, such as Screen, are ignored.
 * A trailing "(...)" in a narration cell is a stage direction and is not read.
 * @returns {{key:string, label:string, start:number, end:number, text:string}[]}
 */
export function readActs(docPath) {
  const md = readFileSync(docPath, 'utf8');
  const cells = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
  const lines = md.split('\n');
  const head = lines.findIndex((l) => {
    if (!l.trim().startsWith('|')) return false;
    const h = cells(l).map((c) => c.toLowerCase());
    return h.includes('time') && h.includes('act') && h.includes('narration');
  });
  if (head < 0) throw new Error(`No table with Time / Act / Narration columns in ${docPath}`);
  const h = cells(lines[head]).map((c) => c.toLowerCase());
  const [iTime, iAct, iText] = ['time', 'act', 'narration'].map((k) => h.indexOf(k));
  const rows = [];
  for (const line of lines.slice(head + 2)) {
    if (!line.trim().startsWith('|')) break;
    const c = cells(line);
    const m = c[iTime].match(/^(\d+:\d{2})\s*[–-]\s*(\d+:\d{2})$/);
    if (!m) continue;
    rows.push({ start: toSec(m[1]), end: toSec(m[2]), label: c[iAct], text: c[iText].replace(/\s*\([^)]*\)\s*$/, '') });
  }
  return ACT_KEYS.map(([key, re]) => {
    const row = rows.find((r) => re.test(r.label));
    if (!row) throw new Error(`Act "${key}" not found in the narration table of ${docPath}`);
    return { key, ...row };
  });
}

const words = (s) => s.split(/\s+/).filter(Boolean).length;
const MAX_WORDS = 13;

/** Splits a long sentence at the comma or dash closest to its middle. */
function splitLong(sentence) {
  if (words(sentence) <= MAX_WORDS) return [sentence];
  const cuts = [...sentence.matchAll(/(,|\s—|:)\s/g)].map((m) => m.index + m[1].length);
  if (cuts.length === 0) return [sentence];
  const mid = sentence.length / 2;
  const cut = cuts.reduce((a, b) => (Math.abs(b - mid) < Math.abs(a - mid) ? b : a));
  return [...splitLong(sentence.slice(0, cut).trim()), ...splitLong(sentence.slice(cut).trim())];
}

/** One caption = one TTS clip. Sentences first, then long ones split in two. */
export function chunk(text) {
  // Split only where the punctuation is followed by a space, so "v1.1" stays whole
  const sentences = text.split(/(?<=[.!?]["”]?)\s+/).map((s) => s.trim()).filter(Boolean);
  // One- and two-word sentences ("Build." "QA.") would flash by, so they join the next one (or the previous one at the end)
  const merged = [];
  let buf = '';
  for (const s of sentences) {
    buf = buf ? `${buf} ${s}` : s;
    if (words(buf) >= 3) {
      merged.push(buf);
      buf = '';
    }
  }
  if (buf) merged.length ? (merged[merged.length - 1] += ` ${buf}`) : merged.push(buf);
  return merged.flatMap(splitLong);
}

/** Spoken form for the temporary TTS voice only; captions keep the script text. */
export function spoken(text) {
  return text
    .replace(/\bv1\.1\b/g, 'v one point one')
    .replace(/\bQA\b/g, 'Q.A.')
    .replace(/\bR([35])\b/g, 'R $1')
    .replace(/\bkaizen\b/gi, 'kai-zen');
}
