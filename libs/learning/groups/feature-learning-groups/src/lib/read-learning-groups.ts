/** One line of “Learning groups”. */
export interface LearningGroupsRow {
  readonly id: string;
  readonly group: string;
  readonly people: number;
  readonly courses: number;
  readonly due: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readLearningGroupsRows(
  kept: unknown,
): readonly LearningGroupsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isLearningGroupsRow) : [];
}

function isLearningGroupsRow(row: unknown): row is LearningGroupsRow {
  const { id, group } = (row ?? {}) as Partial<LearningGroupsRow>;
  return typeof id === 'string' && typeof group === 'string';
}
