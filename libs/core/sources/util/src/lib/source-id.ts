/** An id from one source. Two sources can use the same number for other things. */
export interface SourceId {
  readonly source: string;
  /** The id in that source's own system. */
  readonly id: string;
}

/** `dealer-feed:812`, the only form the rest of the app ever sees. */
export function formatSourceId({ source, id }: SourceId): string {
  return `${source}:${id}`;
}

/** Fails for an id without a source, because then nobody can answer for it. */
export function parseSourceId(text: string): SourceId {
  // Some systems have a colon in their own ids.
  const [, source, id] = /^([a-z][a-z0-9-]*):(.+)$/s.exec(text) ?? [];
  if (!source || !id) throw new Error(`"${text}" doesn't name its source`);
  return { source, id };
}

/** Which source to ask for what, with each source's own ids. */
export function groupBySource(
  ids: readonly string[],
): ReadonlyMap<string, readonly string[]> {
  const groups = new Map<string, string[]>();
  for (const { source, id } of ids.map(parseSourceId)) {
    groups.set(source, [...(groups.get(source) ?? []), id]);
  }
  return groups;
}
