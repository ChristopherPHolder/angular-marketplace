import { uniqueBy } from '@marketplace/toolkit/collections';
import { partsOf, textIn } from '@marketplace/fields/shared';

/** Every word once, whether somebody wrote "Vintage", "vintage" or "#vintage". */
export function readMultipleChoice(
  value: unknown,
): readonly string[] | undefined {
  const written = typeof value === 'string' ? value.split(',') : value;
  if (!Array.isArray(written)) return undefined;
  const words = uniqueBy(
    written.flatMap((one) => textIn(one)?.replace(/^#/, '').trim() || []),
    (word) => word.toLowerCase(),
  );
  return words.length ? words : undefined;
}

/** Whether people can write what the market doesn't list, as with tags. */
export function takesOwnWords(settings: unknown): boolean {
  return partsOf(settings)['own'] === true;
}
