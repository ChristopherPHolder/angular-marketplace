/** One line of “Audience rules”. */
export interface AudienceRulesRow {
  readonly id: string;
  readonly group: string;
  readonly who: string;
  readonly people: number;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readAudienceRulesRows(
  kept: unknown,
): readonly AudienceRulesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isAudienceRulesRow) : [];
}

function isAudienceRulesRow(row: unknown): row is AudienceRulesRow {
  const { id, group } = (row ?? {}) as Partial<AudienceRulesRow>;
  return typeof id === 'string' && typeof group === 'string';
}
