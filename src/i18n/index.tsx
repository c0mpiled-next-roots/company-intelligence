import { createContext, useContext } from 'react';
import type { L, Lang } from '../data/types';
import { dicts, type DictKey } from './dict';

export const LangContext = createContext<Lang>('en');

export function translate(lang: Lang, key: DictKey, vars?: Record<string, string | number>): string {
  let s: string = dicts[lang][key];
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
  return s;
}

export function useLang(): Lang {
  return useContext(LangContext);
}

/** Look up a dictionary key or a fixed {ja, en} pair in the current language. */
export function useT() {
  const lang = useLang();
  const t = (key: DictKey, vars?: Record<string, string | number>) => translate(lang, key, vars);
  const l = (v: L) => v[lang];
  return { t, l, lang };
}
