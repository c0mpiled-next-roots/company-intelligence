import { createHash, timingSafeEqual } from 'node:crypto';

/** Passphrases shorter than this are treated as unset, so a weak value cannot be guessed. */
export const MIN_TOKEN_LENGTH = 16;

/**
 * Compare the passphrase in constant time. An empty, unset, or too-short expected value never matches (reject all).
 * Both sides are hashed first so that a length difference does not change the timing.
 */
export function tokenMatches(given: string | null | undefined, expected: string | null | undefined): boolean {
  if (!expected || expected.length < MIN_TOKEN_LENGTH || !given) return false;
  const a = createHash('sha256').update(given, 'utf8').digest();
  const b = createHash('sha256').update(expected, 'utf8').digest();
  return timingSafeEqual(a, b);
}
