import { inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Remembered, injectRemembered } from '@marketplace/core/storage/util';

/**
 * What somebody told this market about themselves, such as what they are
 * allergic to. It stays in their browser: nobody else ever gets it.
 */
export function rememberedHere<T>(
  name: string,
  read: (stored: unknown) => T,
): Remembered<T> {
  const { market } = inject(MarketStore).configuration();
  return injectRemembered(`${name}:${market}`, read);
}

/** For a list of words. */
export const readWords = (stored: unknown): readonly string[] =>
  Array.isArray(stored)
    ? stored.filter((word) => typeof word === 'string')
    : [];
