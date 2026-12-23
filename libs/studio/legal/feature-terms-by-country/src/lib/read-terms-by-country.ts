/** One line of “Terms by country”. */
export interface TermsByCountryRow {
  readonly id: string;
  readonly country: string;
  readonly version: string;
  readonly since: string;
  readonly daysReturn: number;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readTermsByCountryRows(
  kept: unknown,
): readonly TermsByCountryRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isTermsByCountryRow) : [];
}

function isTermsByCountryRow(row: unknown): row is TermsByCountryRow {
  const { id, country } = (row ?? {}) as Partial<TermsByCountryRow>;
  return typeof id === 'string' && typeof country === 'string';
}
