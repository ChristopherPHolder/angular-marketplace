/** One line of “Call list”. */
export interface CallListRow {
  readonly id: string;
  readonly customer: string;
  readonly phone: string;
  readonly why: string;
  readonly bestTime: string;
  readonly done: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readCallListRows(kept: unknown): readonly CallListRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isCallListRow) : [];
}

function isCallListRow(row: unknown): row is CallListRow {
  const { id, customer } = (row ?? {}) as Partial<CallListRow>;
  return typeof id === 'string' && typeof customer === 'string';
}
