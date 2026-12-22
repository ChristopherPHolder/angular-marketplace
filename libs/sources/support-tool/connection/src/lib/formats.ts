/** Their `812` is `support-tool:812` everywhere else. */
export const fromOwnId = (id: string): string => `support-tool:${id}`;
/** Theirs again. Without the name of the source it already is. */
export const toOwnId = (id: string): string => id.replace(/^support-tool:/, '');

/** Reads their word for something. What the support tool invents later becomes `otherwise`. */
export function ourWord<Ours extends string>(
  theirs: Readonly<Record<Ours, string>>,
  word: string,
  otherwise: Ours,
): Ours {
  return (
    (Object.keys(theirs) as Ours[]).find((ours) => theirs[ours] === word) ??
    otherwise
  );
}
