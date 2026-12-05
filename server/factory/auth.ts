import { createHash, timingSafeEqual } from 'node:crypto';

/**
 * Compare the passphrase in constant time. An empty or unset expected value never matches (reject all).
 * Both sides are hashed first so that a length difference does not change the timing.
 */
export function tokenMatches(given: string | null | undefined, expected: string | null | undefined): boolean {
  if (!expected || !given) return false;
  const a = createHash('sha256').update(given, 'utf8').digest();
  const b = createHash('sha256').update(expected, 'utf8').digest();
  return timingSafeEqual(a, b);
}
