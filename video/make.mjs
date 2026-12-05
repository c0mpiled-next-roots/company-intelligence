// Builds the 90-second demo video from docs/video-90s.md, the slide deck, and the real app.
// docs/video-90s.md・スライド・実際のアプリから 90 秒のデモ動画を作る。
//
//   node video/make.mjs                 everything: narration → capture → captions → assemble
//   node video/make.mjs --no-capture    reuse the takes in video/work/capture (re-edit only)
//   node video/make.mjs --url=https://company-intelligence-sigma.vercel.app   capture the app from there
//   --voice / --sfx                     mix the temporary TTS voice / placeholder tones into the video
//
// By default the video has captions but a silent audio track: the narration is recorded by a person later.
// The TTS still runs, because its clip lengths set the caption timing; it is also saved as
// video/out/senpai-90s-narration-guide.wav for pacing.
//
// Without --url it builds the app and serves it locally with `vite preview` on port 4318.
import { spawn } from 'node:child_process';
import { assemble } from './steps/assemble.mjs';
import { captureApp } from './steps/capture-app.mjs';
import { captureSlides } from './steps/capture-slides.mjs';
import { narrate } from './steps/narrate.mjs';
import { REPO_DIR, run, sleep } from './lib/util.mjs';

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')).map(([k, v]) => [k, v ?? true]));

async function localServer() {
  run('npm', ['run', 'build'], { cwd: REPO_DIR });
  const proc = spawn('npx', ['vite', 'preview', '--port', '4318', '--strictPort'], { cwd: REPO_DIR, stdio: 'ignore', detached: true });
  for (let i = 0; i < 50; i++) {
    try {
      if ((await fetch('http://localhost:4318/')).ok) break;
    } catch {}
    await sleep(200);
  }
  return { url: 'http://localhost:4318', stop: () => process.kill(-proc.pid) };
}

console.log('1/4 narration (temporary TTS) and caption timeline');
narrate();

if (!args['no-capture']) {
  console.log('2/4 capture: slides');
  await captureSlides();
  console.log('3/4 capture: app');
  const server = args.url ? { url: String(args.url).replace(/\/$/, ''), stop() {} } : await localServer();
  try {
    await captureApp({ baseUrl: server.url });
  } finally {
    server.stop();
  }
} else {
  console.log('2-3/4 capture skipped (--no-capture)');
}

console.log('4/4 captions and assembly');
await assemble({ voice: Boolean(args.voice), sfx: Boolean(args.sfx) });
