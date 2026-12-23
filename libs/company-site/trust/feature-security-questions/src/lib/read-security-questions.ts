/** One line of “Security questions”. */
export interface SecurityQuestionsRow {
  readonly id: string;
  readonly question: string;
  readonly shortAnswer: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readSecurityQuestionsRows(
  kept: unknown,
): readonly SecurityQuestionsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isSecurityQuestionsRow) : [];
}

function isSecurityQuestionsRow(row: unknown): row is SecurityQuestionsRow {
  const { id, question } = (row ?? {}) as Partial<SecurityQuestionsRow>;
  return typeof id === 'string' && typeof question === 'string';
}
