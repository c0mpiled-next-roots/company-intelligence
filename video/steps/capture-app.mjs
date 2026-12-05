// Step 3: record the demo acts in the real app, driven by Playwright (CAD → Factory → back to the workspace).
// 工程3: 実際のアプリを Playwright で操作して、デモの幕を録画する(CAD → Factory → 設計画面に戻る)。
// One continuous take. The edit (cuts and fast-forward) happens in assemble.mjs, using the marks saved here.
// ?offline=1 replays the recorded LLM output, so every take is the same.
import { join } from 'node:path';
import { cueTime, openRecorder } from '../lib/recorder.mjs';
import { CAPTION_BAND, WORK, readJson, sleep } from '../lib/util.mjs';

// Capture-only: leave a caption band under the app, and draw a visible mouse pointer (headless has none).
const CAPTURE_CSS = `
#root{height:calc(100% - ${CAPTION_BAND}px)!important}
#vcur{position:fixed;left:0;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;
  border:2px solid #fff;background:rgba(255,255,255,.18);box-shadow:0 0 0 1px rgba(0,0,0,.5);
  pointer-events:none;z-index:99999;transition:transform .12s ease}
#vcur.down{transform:scale(.7);background:rgba(255,176,32,.6)}`;

const CURSOR_JS = () => {
  const c = document.createElement('div');
  c.id = 'vcur';
  document.body.appendChild(c);
  addEventListener('mousemove', (e) => (c.style.translate = `${e.clientX}px ${e.clientY}px`), true);
  addEventListener('mousedown', () => c.classList.add('down'), true);
  addEventListener('mouseup', () => c.classList.remove('down'), true);
  // Every change of a factory step's status, with wall-clock time
  window.__steps = [];
  const seen = {};
  setInterval(() => {
    for (const el of document.querySelectorAll('[data-testid^="step-"][data-status]')) {
      const id = el.dataset.testid.slice(5);
      if (seen[id] !== el.dataset.status) {
        seen[id] = el.dataset.status;
        window.__steps.push({ id, status: el.dataset.status, at: Date.now() });
      }
    }
  }, 40);
};

export async function captureApp({ baseUrl }) {
  const tl = readJson(join(WORK, 'timeline.json'));
  const act = (k) => tl.acts.find((a) => a.key === k);
  const at = (a, re, word, d) => cueTime(tl, a, re, word) ?? d;

  const rec = await openRecorder('app');
  const { page } = rec;
  page.setDefaultTimeout(90_000);
  await page.goto(`${baseUrl}/?offline=1&reset=1&lang=en`);
  await page.addStyleTag({ content: CAPTURE_CSS });
  await page.evaluate(CURSOR_JS);
  await page.mouse.move(700, 620);
  await page.getByTestId('r3-button').waitFor();
  await page.waitForTimeout(2500); // let the 3D view settle

  /** Glide the pointer to the element, then click it at `sec` seconds after the mark. */
  async function clickAt(testId, mark, sec) {
    const el = page.getByTestId(testId);
    await el.waitFor();
    await rec.until(mark, sec - 0.8);
    const b = await el.boundingBox();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 12 });
    await rec.until(mark, sec);
    await page.mouse.down();
    const t = rec.now();
    await sleep(90);
    await page.mouse.up();
    return t;
  }

  // ---- CAD act (0:25–0:42) ----
  rec.mark('cad');
  await clickAt('r3-button', 'cad', at('cad', /R5 to R3/, null, 0) + 0.5);
  rec.mark('r3');
  await clickAt('reject-button', 'cad', at('cad', /Reject\./, 'Reject', 13));
  rec.mark('reject');
  await clickAt('reason-regulation', 'cad', at('cad', /regulation changed/, 'The regulation', 14) + 0.1);
  rec.mark('ticket');

  // ---- Factory act (0:42–1:01): real time here, sped up in the edit ----
  const cadLen = act('cad').end - act('cad').start;
  await clickAt('open-factory', 'cad', cadLen);
  rec.mark('factory');
  await page.getByTestId('approve-button').waitFor({ state: 'visible' });
  rec.mark('approveVisible');
  await page.waitForTimeout(600);
  await clickAt('approve-button', 'approveVisible', 2.0);
  rec.mark('approve');
  await page.getByTestId('deployed-bar').waitFor({ state: 'visible' });
  rec.mark('deployed');

  // ---- Return act (1:01–1:12) ----
  await clickAt('back-to-design', 'deployed', 1.5);
  rec.mark('return');
  // Click a little before "Try R3 again" so the new warning (after a 1.5 s signal) lands on "the warning has changed"
  await clickAt('r3-button', 'return', at('return', /Try R3/, null, 7) - 0.9);
  rec.mark('r3Again');
  await page.getByTestId('new-warning').waitFor({ state: 'visible' });
  rec.mark('newWarning');
  const retLen = act('return').end - act('return').start;
  await rec.until('return', retLen + 0.6);

  // Factory step transitions, converted to seconds in the video
  const t0 = Date.now() - rec.now() * 1000;
  const steps = (await page.evaluate(() => window.__steps)).map((s) => ({ ...s, t: +((s.at - t0) / 1000).toFixed(3) }));
  await rec.close({ steps });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await captureApp({ baseUrl: process.argv[2] ?? 'http://localhost:4318' });
}
