/** One line of “Decision tables”. */
export interface DecisionTablesRow {
  readonly id: string;
  readonly name: string;
  readonly decides: string;
  readonly rows: number;
  readonly active: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readDecisionTablesRows(
  kept: unknown,
): readonly DecisionTablesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isDecisionTablesRow) : [];
}

function isDecisionTablesRow(row: unknown): row is DecisionTablesRow {
  const { id, name } = (row ?? {}) as Partial<DecisionTablesRow>;
  return typeof id === 'string' && typeof name === 'string';
}
