/** Between the ids of one provider and ours: their `812` is `shipping-provider:812` everywhere else. */
export const ownIds = (source: string) => ({
  fromOwnId: (id: string): string => `${source}:${id}`,
  /** Theirs again. Without the name of the source it already is. */
  toOwnId: (id: string): string =>
    id.startsWith(`${source}:`) ? id.slice(source.length + 1) : id,
});

/** Reads their word for something. What a provider invents later becomes `otherwise`. */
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
