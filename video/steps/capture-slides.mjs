// Step 2: record the slide acts (title → problem → how it works, and team → closing).
// 工程2: スライドの幕を録画する(タイトル〜仕組み、チーム〜締め)。
// The deck's own step list (STEPS in docs/slides/index.html) says which narration each → press belongs to.
// Each step advances when the narration (work/timeline.json) reaches the first words of that step.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { narrationAt, normWords, openRecorder } from '../lib/recorder.mjs';
import { SLIDES_HTML, VIDEO_DIR, WORK, readJson } from '../lib/util.mjs';

// Capture-only: lift the bottom wordmark and team line above the caption band, and hide the deck's
// disclaimer (assemble.mjs draws the same text over the whole video, app scenes included). The deck itself is unchanged.
const CAPTURE_CSS = `.wordmark{bottom:170px!important}.teamline{bottom:190px!important}.disclaimer{display:none!important}`;
const FADE_LEAD = 0.2; // press slightly early: slides fade in over 0.45 s

const toSec = (t) => t.split(':').reduce((m, s) => m * 60 + Number(s), 0);
/** When the narration reaches a step: its first 4 words, then 3, then 2 (a short sentence can be its own caption). */
function stepTime(tl, en) {
  const w = normWords(en).split(' ');
  for (let n = Math.min(4, w.length); n >= 2; n--) {
    const at = narrationAt(tl, w.slice(0, n).join(' '));
    if (at != null) return at;
  }
  return null;
}

/**
 * Team headshots from video/private/team-<family name>.jpg (git-ignored; made by prepare-team-photos.sh there).
 * Each one replaces the initial in the avatar of the person whose name contains that family name.
 * Missing files leave the deck's initials as they are.
 */
function teamPhotos() {
  const dir = join(VIDEO_DIR, 'private');
  if (!existsSync(dir)) return {};
  const out = {};
  for (const f of readdirSync(dir)) {
    const m = f.match(/^team-([a-z]+)\.jpe?g$/);
    if (m) out[m[1]] = `data:image/jpeg;base64,${readFileSync(join(dir, f)).toString('base64')}`;
  }
  return out;
}

async function openDeck(name) {
  const rec = await openRecorder(name);
  await rec.page.goto(pathToFileURL(SLIDES_HTML).href);
  await rec.page.addStyleTag({ content: CAPTURE_CSS });
  const placed = await rec.page.evaluate((photos) => {
    const done = [];
    for (const person of document.querySelectorAll('.person')) {
      const name = person.querySelector('.pname')?.textContent.toLowerCase() ?? '';
      const key = Object.keys(photos).find((k) => name.includes(k));
      if (!key) continue;
      person.querySelector('.avatar').innerHTML = `<img src="${photos[key]}" alt="">`;
      done.push(key);
    }
    return done;
  }, teamPhotos());
  if (placed.length) console.log(`  [${name}] team photos: ${placed.join(', ')}`);
  await rec.page.keyboard.press('h'); // hide the HUD
  return rec;
}

/** Records steps [from, to) of the deck; `videoStart` is where this part begins in the final video. */
async function recordPart(name, tl, from, to, videoStart, videoEnd) {
  const rec = await openDeck(name);
  const steps = await rec.page.evaluate('STEPS');
  for (let i = 0; i < from; i++) await rec.page.keyboard.press('ArrowRight');
  await rec.page.waitForTimeout(1500);
  rec.mark('start');
  for (let i = from + 1; i < to; i++) {
    const s = steps[i];
    const said = stepTime(tl, s.en);
    const at = (said ?? toSec(s.t)) - FADE_LEAD - videoStart;
    if (said == null) console.warn(`  [${name}] step ${i}: "${s.en}" not found in the narration; using ${s.t}`);
    await rec.until('start', at);
    await rec.page.keyboard.press('ArrowRight');
    rec.mark(`step-${i}-${s.slide}`);
  }
  await rec.until('start', videoEnd - videoStart + 0.5);
  await rec.close({ segment: { from: 'start', length: videoEnd - videoStart } });
}

export async function captureSlides() {
  const tl = readJson(join(WORK, 'timeline.json'));
  const act = (k) => tl.acts.find((a) => a.key === k);

  // Read the deck's step list once
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(pathToFileURL(SLIDES_HTML).href);
  const steps = await page.evaluate('STEPS');
  await browser.close();
  const cut = steps.findIndex((s) => s.slide === 'cut');
  const team = steps.findIndex((s) => s.slide === 'team');
  if (cut < 0 || team < 0) throw new Error('The deck needs a "cut" step (app capture) and a "team" step');

  await recordPart('slides-a', tl, 0, cut, act('title').start, act('how').end); // 0:00–0:25
  await recordPart('slides-b', tl, team, steps.length, act('team').start, act('closing').end); // 1:12–1:30
}

if (import.meta.url === `file://${process.argv[1]}`) await captureSlides();
