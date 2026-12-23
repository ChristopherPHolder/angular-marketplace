/** One line of “Feature flags”. */
export interface FeatureFlagsRow {
  readonly id: string;
  readonly flag: string;
  readonly on: boolean;
  readonly answerFor: string;
  readonly changed: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readFeatureFlagsRows(
  kept: unknown,
): readonly FeatureFlagsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isFeatureFlagsRow) : [];
}

function isFeatureFlagsRow(row: unknown): row is FeatureFlagsRow {
  const { id, flag } = (row ?? {}) as Partial<FeatureFlagsRow>;
  return typeof id === 'string' && typeof flag === 'string';
}
