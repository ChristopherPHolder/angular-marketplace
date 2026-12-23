/** One line of “Glossary”. */
export interface GlossaryRow {
  readonly id: string;
  readonly term: string;
  readonly german: string;
  readonly spanish: string;
  readonly note: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readGlossaryRows(kept: unknown): readonly GlossaryRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isGlossaryRow) : [];
}

function isGlossaryRow(row: unknown): row is GlossaryRow {
  const { id, term } = (row ?? {}) as Partial<GlossaryRow>;
  return typeof id === 'string' && typeof term === 'string';
}
