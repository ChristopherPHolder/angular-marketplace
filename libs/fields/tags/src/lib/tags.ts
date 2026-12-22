import { uniqueBy } from '@marketplace/toolkit/collections';

/** Every tag once, whether somebody wrote "Vintage", "vintage" or "#vintage". */
export function readTags(value: unknown): readonly string[] | undefined {
  const written = typeof value === 'string' ? value.split(',') : value;
  if (!Array.isArray(written)) return undefined;
  const tags = uniqueBy(
    written.flatMap((one) => textIn(one)?.replace(/^#/, '').trim() || []),
    (tag) => tag.toLowerCase(),
  );
  return tags.length ? tags : undefined;
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
