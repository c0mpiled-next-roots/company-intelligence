// A Playwright page that records video, plus a clock for marking moments in that video.
// Playwright の録画ページと、録画内の時刻に印を付ける時計。
import { renameSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { H, W, WORK, ensureDir, sleep, writeJson } from './util.mjs';

export async function openRecorder(name) {
  const dir = ensureDir(join(WORK, 'capture'));
  const browser = await chromium.launch({
    headless: process.env.HEADED !== '1',
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'],
  });
  const context = await browser.newContext({
    viewport: { width: W, height: H },
    deviceScaleFactor: 1,
    recordVideo: { dir, size: { width: W, height: H } },
  });
  // The video starts with the page; marks are seconds from here (accurate to roughly 0.1 s)
  const t0 = Date.now();
  const page = await context.newPage();
  const marks = {};
  const now = () => (Date.now() - t0) / 1000;

  return {
    page,
    now,
    mark(key) {
      marks[key] = +now().toFixed(3);
      console.log(`  [${name}] ${key} @ ${marks[key]}s`);
      return marks[key];
    },
    /** Waits until `sec` seconds after the mark `key`. */
    async until(key, sec) {
      await sleep((marks[key] + sec - now()) * 1000);
    },
    async close(extra = {}) {
      const video = page.video();
      await context.close();
      await browser.close();
      const file = join(dir, `${name}.webm`);
      renameSync(await video.path(), file);
      writeJson(join(dir, `${name}.json`), { file, marks, ...extra });
      return { file, marks };
    },
  };
}

/** Time (s from the act start) of the given word inside a caption cue, by character position. */
export function cueTime(timeline, act, pattern, word) {
  const a = timeline.acts.find((x) => x.key === act);
  const cue = timeline.cues.find((c) => c.act === act && pattern.test(c.text));
  if (!cue) return null;
  let at = cue.start;
  if (word) {
    const pos = cue.text.indexOf(word);
    if (pos > 0) at += ((cue.end - cue.start) * pos) / cue.text.length;
  }
  return +(at - a.start).toFixed(3);
}

/** Lower case, punctuation stripped from word edges only (so "200,000" stays whole), single spaces. */
export const normWords = (s) =>
  s.toLowerCase().split(/\s+/).map((w) => w.replace(/^[^\w']+|[^\w']+$/g, '')).filter(Boolean).join(' ');

/**
 * Time (s in the video) at which the narration says `phrase`, or null.
 * Compares word by word, ignoring case and punctuation; within a caption the time is estimated by character position.
 */
export function narrationAt(timeline, phrase) {
  const p = normWords(phrase);
  for (const cue of timeline.cues) {
    const text = normWords(cue.text);
    const pos = text.indexOf(p);
    if (pos >= 0) return +(cue.start + ((cue.end - cue.start) * pos) / text.length).toFixed(3);
  }
  return null;
}
