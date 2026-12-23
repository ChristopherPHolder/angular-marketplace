/** One line of “Possible duplicates”. */
export interface PossibleDuplicatesRow {
  readonly id: string;
  readonly item: string;
  readonly looksLike: string;
  readonly sameBarcode: boolean;
  readonly match: number;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readPossibleDuplicatesRows(
  kept: unknown,
): readonly PossibleDuplicatesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isPossibleDuplicatesRow) : [];
}

function isPossibleDuplicatesRow(row: unknown): row is PossibleDuplicatesRow {
  const { id, item } = (row ?? {}) as Partial<PossibleDuplicatesRow>;
  return typeof id === 'string' && typeof item === 'string';
}
