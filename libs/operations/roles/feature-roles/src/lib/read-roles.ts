/** One line of “Roles”. */
export interface RolesRow {
  readonly id: string;
  readonly role: string;
  readonly people: number;
  readonly maySee: string;
  readonly mayChange: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readRolesRows(kept: unknown): readonly RolesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isRolesRow) : [];
}

function isRolesRow(row: unknown): row is RolesRow {
  const { id, role } = (row ?? {}) as Partial<RolesRow>;
  return typeof id === 'string' && typeof role === 'string';
}
