import type { Lang } from '../data/types';

const TOKEN_KEY = 'senpai.liveToken';

export type UrlOptions = {
  offline: boolean;
  lang: Lang | null;
  reset: boolean;
  /** Shorten animation timings (for automated tests) */
  fast: boolean;
};

function safeSession(): Storage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

/** Accepted passphrase format (length and characters only; the server decides if it is correct) */
const TOKEN_FORMAT = /^[\x21-\x7e]{1,256}$/;

/**
 * Read URL options and remove the passphrase and reset flag from the URL.
 * The passphrase moves to sessionStorage (and is sent as a header afterwards).
 * Accepts `?live=` or `#live=`. `#live=` is never sent to the server, so it stays out of access logs.
 */
export function readUrlOptions(): UrlOptions {
  const url = new URL(window.location.href);
  const p = url.searchParams;
  const hash = new URLSearchParams(url.hash.replace(/^#/, ''));
  const live = hash.get('live') ?? p.get('live');
  if (live && TOKEN_FORMAT.test(live)) safeSession()?.setItem(TOKEN_KEY, live);
  const langParam = p.get('lang');
  const opts: UrlOptions = {
    offline: p.get('offline') === '1',
    lang: langParam === 'en' || langParam === 'ja' ? langParam : null,
    reset: p.get('reset') === '1',
    fast: p.get('fast') === '1',
  };
  if (live || opts.reset) {
    p.delete('live');
    p.delete('reset');
    hash.delete('live');
    const h = hash.toString();
    window.history.replaceState(null, '', url.pathname + (p.size ? `?${p}` : '') + (h ? `#${h}` : ''));
  }
  return opts;
}

export function getLiveToken(): string | null {
  return safeSession()?.getItem(TOKEN_KEY) ?? null;
}
