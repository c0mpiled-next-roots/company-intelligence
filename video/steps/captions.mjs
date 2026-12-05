// Step 4: caption images and the subtitle file.
// 工程4: 字幕の画像と字幕ファイル(.srt)を作る。
// This ffmpeg build has no text filters (drawtext / subtitles), so captions are drawn in Chromium as
// transparent PNG strips and overlaid in assemble.mjs. The same text also goes into an .srt and a soft track.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { CAPTION_BAND, OUT, SLIDES_HTML, W, WORK, ensureDir, readJson } from '../lib/util.mjs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const strip = ({ caption = '', badge = '', draft = '', disclaimer = '' }) => `<!doctype html><html><head><meta charset="utf-8"><style>
  html,body{margin:0;background:transparent;width:${W}px;height:${CAPTION_BAND}px;overflow:hidden}
  body{font-family:"Inter","Helvetica Neue",Arial,sans-serif;position:relative}
  .cap{position:absolute;left:330px;right:330px;top:0;bottom:0;display:grid;place-items:center;text-align:center;
    color:#f4f6fa;font-size:40px;line-height:1.25;font-weight:500;letter-spacing:.005em;
    text-shadow:0 2px 6px rgba(0,0,0,.9),0 0 2px rgba(0,0,0,.9)}
  .badge{position:absolute;left:36px;top:50%;transform:translateY(-50%);color:#ffb020;font:600 22px/1 ui-monospace,Menlo,monospace;
    letter-spacing:.12em;border:1.5px solid #ffb020;border-radius:6px;padding:9px 12px;background:rgba(11,14,20,.75)}
  .draft{position:absolute;left:36px;bottom:12px;color:rgba(200,208,222,.5);font:500 14px/1.3 ui-monospace,Menlo,monospace;
    letter-spacing:.08em}
  .disc{position:absolute;right:32px;bottom:12px;color:rgba(200,208,222,.7);font-size:16px;letter-spacing:.01em}
</style></head><body>
  ${caption ? `<div class="cap"><span>${esc(caption)}</span></div>` : ''}
  ${badge ? `<div class="badge">${esc(badge)}</div>` : ''}
  ${draft ? `<div class="draft">${esc(draft)}</div>` : ''}
  ${disclaimer ? `<div class="disc">${esc(disclaimer)}</div>` : ''}
</body></html>`;

/** The deck's English disclaimer ("Independent project. Not affiliated with ..."), so it is written in one place. */
function disclaimerText() {
  const m = readFileSync(SLIDES_HTML, 'utf8').match(/id="disclaimer"[^>]*data-t="([^|"]+)/);
  return m ? m[1] : null;
}

const srtTime = (t) => {
  const ms = Math.round(t * 1000);
  const p = (n, w = 2) => String(n).padStart(w, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};

/**
 * Renders one PNG strip per caption, a blank strip, and the fast-forward badges.
 * `mark` is the small draft label in the bottom right of every caption strip.
 */
export async function renderCaptions(badges = [], mark = 'DRAFT v0') {
  const tl = readJson(join(WORK, 'timeline.json'));
  const dir = ensureDir(join(WORK, 'captions'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: CAPTION_BAND } });
  const shot = async (html, file) => {
    await page.setContent(html);
    await page.screenshot({ path: join(dir, file), omitBackground: true });
    return join(dir, file);
  };

  const blank = await shot(strip({ draft: mark }), 'blank.png');
  const cues = [];
  for (const [i, c] of tl.cues.entries()) cues.push({ ...c, png: await shot(strip({ caption: c.text, draft: mark }), `cue-${String(i).padStart(2, '0')}.png`) });
  const badgePngs = {};
  for (const b of badges) badgePngs[b] = await shot(strip({ badge: b }), `badge-${b.replace(/\W+/g, '_')}.png`);
  const text = disclaimerText();
  const disclaimer = text ? await shot(strip({ disclaimer: text }), 'disclaimer.png') : null;
  await browser.close();

  ensureDir(OUT);
  const srt = tl.cues.map((c, i) => `${i + 1}\n${srtTime(c.start)} --> ${srtTime(c.end)}\n${c.text}\n`).join('\n');
  writeFileSync(join(OUT, 'senpai-90s-draft.en.srt'), srt);
  return { blank, cues, badgePngs, disclaimer, srt: join(OUT, 'senpai-90s-draft.en.srt') };
}
