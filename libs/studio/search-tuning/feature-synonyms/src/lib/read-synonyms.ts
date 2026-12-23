/** One line of “Synonyms”. */
export interface SynonymsRow {
  readonly id: string;
  readonly word: string;
  readonly alsoFinds: string;
  readonly bothWays: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readSynonymsRows(kept: unknown): readonly SynonymsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isSynonymsRow) : [];
}

function isSynonymsRow(row: unknown): row is SynonymsRow {
  const { id, word } = (row ?? {}) as Partial<SynonymsRow>;
  return typeof id === 'string' && typeof word === 'string';
}
