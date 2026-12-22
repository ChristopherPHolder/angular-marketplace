import type { PolicyHint } from './hints';

/** A part of a text, and what is wrong with it. */
export interface MarkedPart {
  readonly text: string;
  readonly hint?: PolicyHint;
}

/**
 * Cuts a text where hints begin and end, so a template marks them without ever
 * inserting HTML. Where two overlap, the first one wins.
 */
export function markText(
  text: string,
  hints: readonly PolicyHint[],
): readonly MarkedPart[] {
  const parts: MarkedPart[] = [];
  let at = 0;
  const marked = hints
    .flatMap((hint) => (hint.span ? [{ hint, ...hint.span }] : []))
    .toSorted((a, b) => a.start - b.start);
  for (const { hint, start, end } of marked) {
    if (start < at) continue;
    if (start > at) parts.push({ text: text.slice(at, start) });
    parts.push({ text: text.slice(start, end), hint });
    at = end;
  }
  if (at < text.length) parts.push({ text: text.slice(at) });
  return parts;
}
