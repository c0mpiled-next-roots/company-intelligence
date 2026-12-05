import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const VIDEO_DIR = dirname(dirname(fileURLToPath(import.meta.url)));
export const REPO_DIR = dirname(VIDEO_DIR);
export const WORK = join(VIDEO_DIR, 'work');
export const OUT = join(VIDEO_DIR, 'out');
export const SCRIPT_DOC = join(REPO_DIR, 'docs', 'video-90s.md');
export const SLIDES_HTML = join(REPO_DIR, 'docs', 'slides', 'index.html');

export const W = 1920;
export const H = 1080;
/** Height of the caption band at the bottom of the frame / 画面下の字幕帯の高さ */
export const CAPTION_BAND = 132;
export const FPS = 30;

export function ensureDir(p) {
  mkdirSync(p, { recursive: true });
  return p;
}

export function run(cmd, args, opts = {}) {
  return execFileSync(cmd, args, { stdio: opts.quiet ? 'pipe' : ['ignore', 'inherit', 'inherit'], encoding: 'utf8', ...opts });
}

export function ffmpeg(args) {
  run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
}

export function duration(file) {
  const out = run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { quiet: true });
  return Number(out.trim());
}

export const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
export const writeJson = (p, v) => {
  ensureDir(dirname(p));
  writeFileSync(p, JSON.stringify(v, null, 2) + '\n');
};

export const sleep = (ms) => new Promise((r) => setTimeout(r, Math.max(0, ms)));
