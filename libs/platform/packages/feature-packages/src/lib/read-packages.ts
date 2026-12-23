/** One line of “Packages”. */
export interface PackagesRow {
  readonly id: string;
  readonly answerPackage: string;
  readonly markets: number;
  readonly listings: number;
  readonly perMonth: number;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readPackagesRows(kept: unknown): readonly PackagesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isPackagesRow) : [];
}

function isPackagesRow(row: unknown): row is PackagesRow {
  const { id, answerPackage } = (row ?? {}) as Partial<PackagesRow>;
  return typeof id === 'string' && typeof answerPackage === 'string';
}
