import { uniqueBy } from '@marketplace/toolkit/collections';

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

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
