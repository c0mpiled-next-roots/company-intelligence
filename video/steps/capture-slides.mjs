// Step 2: record the slide acts (title → problem → how it works, and team → closing).
// 工程2: スライドの幕を録画する(タイトル〜仕組み、チーム〜締め)。
// Beats advance with → at the moment the narration reaches them (from work/timeline.json).
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { cueTime, openRecorder } from '../lib/recorder.mjs';
import { SLIDES_HTML, WORK, readJson } from '../lib/util.mjs';

// Capture-only: lift the bottom wordmark and team line above the caption band. The deck itself is unchanged.
const CAPTURE_CSS = `.wordmark{bottom:170px!important}.teamline{bottom:190px!important}`;

async function openDeck(name) {
  const rec = await openRecorder(name);
  await rec.page.goto(pathToFileURL(SLIDES_HTML).href);
  await rec.page.addStyleTag({ content: CAPTURE_CSS });
  await rec.page.keyboard.press('h'); // hide the HUD
  return rec;
}

const next = (rec) => rec.page.keyboard.press('ArrowRight');

export async function captureSlides() {
  const tl = readJson(join(WORK, 'timeline.json'));
  const act = (k) => tl.acts.find((a) => a.key === k);
  const fallback = (v, d) => (v == null ? d : v);

  // ---- Part A: 0:00–0:25 ----
  {
    const rec = await openDeck('slides-a');
    await rec.page.waitForTimeout(1500);
    const s = act('title').start;
    rec.mark('start');
    const plan = [
      ['problem-1', act('problem').start - s], // 100 years
      ['problem-2', act('problem').start - s + fallback(cueTime(tl, 'problem', /kaizen/, 'and a culture'), 5)], // KAIZEN
      ['problem-3', act('problem').start - s + fallback(cueTime(tl, 'problem', /200,000 people/), 8)], // 200,000 dots
      ['loop-1', act('how').start - s], // loop diagram + dots
      ['loop-2', act('how').start - s + fallback(cueTime(tl, 'how', /power of/, "it's"), 4)], // all dots light up
    ];
    for (const [key, at] of plan) {
      await rec.until('start', at);
      await next(rec);
      rec.mark(key);
    }
    await rec.until('start', act('how').end - s + 0.5);
    await rec.close({ segment: { from: 'start', length: act('how').end - s } });
  }

  // ---- Part B: 1:12–1:30 ----
  {
    const rec = await openDeck('slides-b');
    for (let i = 0; i < 7; i++) await next(rec); // to the team slide
    await rec.page.waitForTimeout(1500);
    const s = act('team').start;
    rec.mark('start');
    await rec.until('start', act('closing').start - s);
    await next(rec);
    rec.mark('closing');
    await rec.until('start', act('closing').end - s + 0.5);
    await rec.close({ segment: { from: 'start', length: act('closing').end - s } });
  }
}

if (import.meta.url === `file://${process.argv[1]}`) await captureSlides();
