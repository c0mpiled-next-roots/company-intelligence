// Step 5: cut, speed up, and join the takes; add captions, narration, and sound effects.
// 工程5: 収録を切り出し・早送りして結合し、字幕・ナレーション・効果音を重ねる。
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CAPTION_BAND, FPS, H, OUT, WORK, ensureDir, ffmpeg, readJson, writeJson } from '../lib/util.mjs';
import { renderCaptions } from './captions.mjs';

const r3 = (n) => +n.toFixed(3);

/** The edit decision list: which part of which take plays when, and how fast. */
function buildEdl(tl) {
  const act = (k) => tl.acts.find((a) => a.key === k);
  const len = (k) => act(k).end - act(k).start;
  const A = readJson(join(WORK, 'capture', 'slides-a.json'));
  const B = readJson(join(WORK, 'capture', 'slides-b.json'));
  const app = readJson(join(WORK, 'capture', 'app.json'));
  const m = app.marks;
  const first = (id, status, after = 0) => app.steps.find((s) => s.id === id && s.status === status && s.t >= after)?.t;

  // Factory act: steps 1–4 and the first build play a little fast so they follow the narration,
  // QA's failure plays near real time, the second build / QA / Before-After are fast-forwarded,
  // and the approval click plays in real time.
  const qa1 = first('qa', 'running');
  const qaFail = first('qa', 'failed');
  const fLen = len('factory');
  // The QA attempt starts on screen as the narration says "Build. QA." (11.8 s into the act if that line is missing)
  const buildCue = tl.cues.find((c) => c.act === 'factory' && /\bBuild\b/.test(c.text));
  const f2 = [qa1, qaFail + 0.25];
  const f2Speed = 1.5;
  const f4 = [m.approve - 0.9, m.approve + 1.4];
  // ...but always leave at least 1.5 s for the fast-forwarded second build / QA / Before-After
  const f1Max = fLen - (f2[1] - f2[0]) / f2Speed - (f4[1] - f4[0]) - 1.5;
  const f1Out = Math.min(f1Max, 13, Math.max(6, buildCue ? buildCue.start - act('factory').start + 0.6 : 11.8));
  const f3 = [f2[1], f4[0]];
  const f3Out = fLen - f1Out - (f2[1] - f2[0]) / f2Speed - (f4[1] - f4[0]);
  if (f3Out < 0.5) throw new Error(`Factory act does not fit: ${f3Out.toFixed(2)} s left for the fast-forward`);

  const seg = (src, from, to, speed = 1, badge) => ({ src, from: r3(from), to: r3(to), speed: r3(speed), out: r3((to - from) / speed), badge });
  const edl = [
    seg('slides-a', A.marks.start, A.marks.start + act('how').end - act('title').start),
    seg('app', m.cad, m.cad + len('cad')),
    seg('app', m.factory, qa1, (qa1 - m.factory) / f1Out),
    seg('app', f2[0], f2[1], f2Speed),
    seg('app', f3[0], f3[1], (f3[1] - f3[0]) / f3Out),
    seg('app', f4[0], f4[1]),
    seg('app', m.return, m.return + len('return')),
    seg('slides-b', B.marks.start, B.marks.start + act('closing').end - act('team').start),
  ];
  for (const s of edl) if (s.speed > 1.05) s.badge = `▶▶ ×${s.speed.toFixed(1)}`;

  // Sound effects, in output seconds (temporary synthetic tones)
  const sfx = [
    { at: act('cad').start + (m.ticket - m.cad), kind: 'ding' }, // ticket #128
    { at: act('factory').start + f1Out + (qaFail - qa1) / f2Speed, kind: 'buzz' }, // QA sends it back
    { at: act('return').start + (m.newWarning - m.return), kind: 'ding' }, // the new warning
  ].map((s) => ({ ...s, at: r3(s.at) }));
  return { edl, sfx };
}

const TONE = {
  ding: 'sin(2*PI*1318*t)*exp(-9*t)*0.22+sin(2*PI*1760*t)*exp(-12*t)*0.12',
  buzz: '(sin(2*PI*196*t)+0.5*sin(2*PI*392*t))*exp(-6*t)*0.22',
};

/** Writes a `total`-second stereo track with the TTS clips and/or the sound effects; silence if neither. */
function mixAudio(tl, sfx, total, { voice, sfx: withSfx }, file) {
  const aIn = [];
  const aF = [];
  const labels = [];
  if (voice) {
    tl.cues.forEach((c, i) => {
      aIn.push('-i', c.file);
      aF.push(`[${i}:a]adelay=${Math.round(c.start * 1000)}:all=1[n${i}]`);
      labels.push(`[n${i}]`);
    });
  }
  if (withSfx) {
    sfx.forEach((s, j) => {
      aF.push(`aevalsrc='${TONE[s.kind]}':s=48000:d=0.6,adelay=${Math.round(s.at * 1000)}:all=1[x${j}]`);
      labels.push(`[x${j}]`);
    });
  }
  if (labels.length === 0) aF.push(`anullsrc=r=48000:cl=stereo,atrim=0:${total}[a]`);
  else aF.push(`${labels.join('')}amix=inputs=${labels.length}:normalize=0:duration=longest,apad=whole_dur=${total}[a]`);
  ffmpeg([...aIn, '-filter_complex', aF.join(';'), '-map', '[a]', '-t', String(total), '-ar', '48000', '-ac', '2', file]);
}

/**
 * @param {{voice?: boolean, sfx?: boolean}} opts  voice: mix the temporary TTS into the video; sfx: add the placeholder tones
 */
export async function assemble(opts = {}) {
  const tl = readJson(join(WORK, 'timeline.json'));
  const { edl, sfx } = buildEdl(tl);
  let t = 0;
  for (const s of edl) {
    s.start = r3(t);
    t += s.out;
  }
  const total = r3(t);
  writeJson(join(WORK, 'edl.json'), { total, edl, sfx });
  console.table(edl.map(({ src, from, to, speed, out, start, badge }) => ({ src, from, to, speed, out, start, badge })));

  const badges = [...new Set(edl.map((s) => s.badge).filter(Boolean))];
  const cap = await renderCaptions(badges, opts.voice ? 'DRAFT v0 · temporary TTS voice' : 'DRAFT v0');

  // ---- caption track: a PNG slideshow with alpha (each caption holds until the next one in its act) ----
  const cues = cap.cues;
  const list = [];
  let at = 0;
  for (const [i, c] of cues.entries()) {
    const nxt = cues[i + 1];
    const end = nxt && nxt.act === c.act && nxt.start - c.end < 0.8 ? nxt.start : c.end + 0.3;
    if (c.start > at) list.push([cap.blank, c.start - at]);
    list.push([c.png, end - Math.max(c.start, at)]);
    at = end;
  }
  if (total > at) list.push([cap.blank, total - at]);
  list.push([cap.blank, 0.04]);
  const listFile = join(WORK, 'captions', 'list.txt');
  writeFileSync(listFile, list.map(([f, d]) => `file '${f}'\nduration ${d.toFixed(3)}`).join('\n') + `\nfile '${cap.blank}'\n`);
  const capTrack = join(WORK, 'captions', 'track.mov');
  ffmpeg(['-f', 'concat', '-safe', '0', '-i', listFile, '-vf', `fps=${FPS},format=argb`, '-c:v', 'qtrle', '-t', String(total), capTrack]);

  // ---- audio ----
  // By default the video is silent: the narration will be recorded by a person and added later.
  // The TTS clips only set the caption timing; they are also saved as a separate pacing guide.
  ensureDir(OUT);
  const audio = join(WORK, 'audio.wav');
  mixAudio(tl, sfx, total, { voice: opts.voice, sfx: opts.sfx }, audio);
  mixAudio(tl, sfx, total, { voice: true, sfx: false }, join(OUT, 'senpai-90s-narration-guide.wav'));

  // ---- picture ----
  const srcs = ['slides-a', 'app', 'slides-b'];
  const vIn = srcs.flatMap((s) => ['-i', join(WORK, 'capture', `${s}.webm`)]);
  vIn.push('-i', capTrack);
  const badgeIdx = {};
  badges.forEach((b, k) => {
    vIn.push('-loop', '1', '-i', cap.badgePngs[b]);
    badgeIdx[b] = 4 + k;
  });
  let discIdx = -1;
  if (cap.disclaimer) {
    vIn.push('-loop', '1', '-i', cap.disclaimer);
    discIdx = 4 + badges.length;
  }
  const vF = [];
  const uses = srcs.map((s) => edl.filter((e) => e.src === s).length);
  srcs.forEach((s, k) => vF.push(`[${k}:v]split=${uses[k]}${Array.from({ length: uses[k] }, (_, j) => `[${s}${j}]`).join('')}`));
  const seen = Object.fromEntries(srcs.map((s) => [s, 0]));
  edl.forEach((e, i) => {
    const lab = `${e.src}${seen[e.src]++}`;
    vF.push(`[${lab}]trim=start=${e.from}:end=${e.to},setpts=(PTS-STARTPTS)/${e.speed},fps=${FPS},trim=duration=${e.out},setpts=PTS-STARTPTS[s${i}]`);
  });
  vF.push(`${edl.map((_, i) => `[s${i}]`).join('')}concat=n=${edl.length}:v=1:a=0[base]`);
  vF.push(`[base][3:v]overlay=0:${H - CAPTION_BAND}:format=auto:shortest=1[v0]`);
  let last = 'v0';
  if (cap.disclaimer) {
    // Disclaimer from the first mention of the company (the Problem act) to the end
    vF.push(`[${last}][${discIdx}:v]overlay=0:${H - CAPTION_BAND}:enable='gte(t,${tl.acts.find((x) => x.key === 'problem').start})'[d0]`);
    last = 'd0';
  }
  edl.filter((e) => e.badge).forEach((e, k) => {
    vF.push(`[${last}][${badgeIdx[e.badge]}:v]overlay=0:${H - CAPTION_BAND}:enable='between(t,${e.start},${r3(e.start + e.out)})'[b${k}]`);
    last = `b${k}`;
  });
  vF.push(`[${last}]format=yuv420p[v]`);

  const out = join(OUT, 'senpai-90s-draft.mp4');
  ffmpeg([
    ...vIn, '-i', audio, '-i', cap.srt,
    '-filter_complex', vF.join(';'),
    '-map', '[v]', '-map', `${vIn.filter((x) => x === '-i').length}:a`, '-map', `${vIn.filter((x) => x === '-i').length + 1}:s`,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-r', String(FPS),
    '-c:a', 'aac', '-b:a', '192k', '-c:s', 'mov_text', '-metadata:s:s:0', 'language=eng',
    '-t', String(total), '-movflags', '+faststart', out,
  ]);
  console.log(`\n✓ ${out} (${total}s)`);
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await assemble({ voice: process.argv.includes('--voice'), sfx: process.argv.includes('--sfx') });
}
