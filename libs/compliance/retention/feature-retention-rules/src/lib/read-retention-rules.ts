/** One line of “Retention rules”. */
export interface RetentionRulesRow {
  readonly id: string;
  readonly what: string;
  readonly years: number;
  readonly then: string;
  readonly active: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readRetentionRulesRows(
  kept: unknown,
): readonly RetentionRulesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isRetentionRulesRow) : [];
}

function isRetentionRulesRow(row: unknown): row is RetentionRulesRow {
  const { id, what } = (row ?? {}) as Partial<RetentionRulesRow>;
  return typeof id === 'string' && typeof what === 'string';
}
