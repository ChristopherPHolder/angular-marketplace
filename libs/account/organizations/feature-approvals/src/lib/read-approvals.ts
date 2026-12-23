/** One line of “Approvals”. */
export interface ApprovalsRow {
  readonly id: string;
  readonly what: string;
  readonly askedBy: string;
  readonly amount: number;
  readonly neededBy: string;
  readonly approved: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readApprovalsRows(kept: unknown): readonly ApprovalsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isApprovalsRow) : [];
}

function isApprovalsRow(row: unknown): row is ApprovalsRow {
  const { id, what } = (row ?? {}) as Partial<ApprovalsRow>;
  return typeof id === 'string' && typeof what === 'string';
}
