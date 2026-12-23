/** One line of “Company members”. */
export interface CompanyMembersRow {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly spendingLimit: number;
  readonly mayApprove: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readCompanyMembersRows(
  kept: unknown,
): readonly CompanyMembersRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isCompanyMembersRow) : [];
}

function isCompanyMembersRow(row: unknown): row is CompanyMembersRow {
  const { id, name } = (row ?? {}) as Partial<CompanyMembersRow>;
  return typeof id === 'string' && typeof name === 'string';
}
