/** One line of “Audit log”. */
export interface AuditLogRow {
  readonly id: string;
  readonly who: string;
  readonly did: string;
  readonly toWhat: string;
  readonly when: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readAuditLogRows(kept: unknown): readonly AuditLogRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isAuditLogRow) : [];
}

function isAuditLogRow(row: unknown): row is AuditLogRow {
  const { id, who } = (row ?? {}) as Partial<AuditLogRow>;
  return typeof id === 'string' && typeof who === 'string';
}
