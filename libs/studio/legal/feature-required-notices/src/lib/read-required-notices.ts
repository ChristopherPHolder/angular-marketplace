/** One line of “Required notices”. */
export interface RequiredNoticesRow {
  readonly id: string;
  readonly notice: string;
  readonly where: string;
  readonly country: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readRequiredNoticesRows(
  kept: unknown,
): readonly RequiredNoticesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isRequiredNoticesRow) : [];
}

function isRequiredNoticesRow(row: unknown): row is RequiredNoticesRow {
  const { id, notice } = (row ?? {}) as Partial<RequiredNoticesRow>;
  return typeof id === 'string' && typeof notice === 'string';
}
