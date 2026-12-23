/** One line of “Label layouts”. */
export interface LabelLayoutsRow {
  readonly id: string;
  readonly name: string;
  readonly widthMm: number;
  readonly heightMm: number;
  readonly perSheet: number;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readLabelLayoutsRows(
  kept: unknown,
): readonly LabelLayoutsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isLabelLayoutsRow) : [];
}

function isLabelLayoutsRow(row: unknown): row is LabelLayoutsRow {
  const { id, name } = (row ?? {}) as Partial<LabelLayoutsRow>;
  return typeof id === 'string' && typeof name === 'string';
}
