/** One line of “Searches without results”. */
export interface SearchesWithoutResultsRow {
  readonly id: string;
  readonly typed: string;
  readonly times: number;
  readonly answerTry: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readSearchesWithoutResultsRows(
  kept: unknown,
): readonly SearchesWithoutResultsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isSearchesWithoutResultsRow) : [];
}

function isSearchesWithoutResultsRow(
  row: unknown,
): row is SearchesWithoutResultsRow {
  const { id, typed } = (row ?? {}) as Partial<SearchesWithoutResultsRow>;
  return typeof id === 'string' && typeof typed === 'string';
}
