// Step 1: temporary TTS narration and the caption timeline.
// 工程1: 仮の読み上げ音声と字幕のタイムライン。
// Each caption chunk is one clip from macOS `say`, laid out one after another inside its act's time window.
// If an act runs long, every clip in that act is sped up by the same factor (atempo) so it fits.
import { existsSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chunk, readActs, spoken } from '../lib/script.mjs';
import { SCRIPT_DOC, WORK, duration, ensureDir, ffmpeg, run, writeJson } from '../lib/util.mjs';

const VOICE = process.env.TTS_VOICE ?? 'Samantha';
// 130 words/min is a slow, unhurried read. Captions are timed to it, so a person reading slowly still fits each act
const RATE = process.env.TTS_RATE ?? '130'; // words per minute
if (VOICE.startsWith('-') || !/^\d+$/.test(RATE)) throw new Error('TTS_VOICE must not start with "-" and TTS_RATE must be a number');
const LEAD = 0.3; // silence at the start of each act
const TAIL = 0.35; // silence kept before the next act
const GAP = 0.2; // pause between clips
const MAX_TEMPO = 1.3; // above this the voice sounds rushed; reported as an overrun instead

export function narrate() {
  const dir = join(WORK, 'narration');
  if (existsSync(dir)) rmSync(dir, { recursive: true });
  ensureDir(dir);
  const acts = readActs(SCRIPT_DOC);
  const cues = [];
  const report = [];

  for (const act of acts) {
    const parts = chunk(act.text);
    const clips = parts.map((text, i) => {
      const base = join(dir, `${act.key}-${String(i).padStart(2, '0')}`);
      // The text goes through a file so a line starting with "-" is never read as an option
      writeFileSync(`${base}.txt`, spoken(text));
      run('say', ['-v', VOICE, '-r', RATE, '-o', `${base}.aiff`, '-f', `${base}.txt`]);
      rmSync(`${base}.txt`);
      ffmpeg(['-i', `${base}.aiff`, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse', '-ar', '48000', '-ac', '1', `${base}.raw.wav`]);
      rmSync(`${base}.aiff`);
      return { text, base, d: duration(`${base}.raw.wav`) };
    });

    const window = act.end - act.start - LEAD - TAIL;
    const gaps = GAP * (clips.length - 1);
    const speech = clips.reduce((s, c) => s + c.d, 0);
    let tempo = Math.max(1, speech / (window - gaps));
    const overrun = tempo > MAX_TEMPO;
    if (overrun) tempo = MAX_TEMPO;

    let t = act.start + LEAD;
    for (const [i, c] of clips.entries()) {
      const file = `${c.base}.wav`;
      if (tempo > 1) ffmpeg(['-i', `${c.base}.raw.wav`, '-af', `atempo=${tempo.toFixed(4)}`, file]);
      else ffmpeg(['-i', `${c.base}.raw.wav`, file]);
      rmSync(`${c.base}.raw.wav`);
      const d = duration(file);
      cues.push({ act: act.key, index: i, text: c.text, start: +t.toFixed(3), end: +(t + d).toFixed(3), file });
      t += d + GAP;
    }
    const spokenEnd = t - GAP;
    report.push({
      act: act.key,
      window: `${act.start}s–${act.end}s`,
      words: act.text.split(/\s+/).length,
      speechSec: +speech.toFixed(2),
      tempo: +tempo.toFixed(3),
      overrunSec: overrun ? +(spokenEnd - act.end).toFixed(2) : 0,
    });
  }

  writeJson(join(WORK, 'timeline.json'), { voice: VOICE, rate: RATE, acts, cues, report });
  console.table(report);
  for (const r of report) {
    if (r.tempo > 1) console.warn(`  ! ${r.act}: too long to read at ${RATE} words/min; sped up ×${r.tempo}. Trim the narration in docs/video-90s.md`);
  }
  return { acts, cues };
}

if (import.meta.url === `file://${process.argv[1]}`) narrate();
