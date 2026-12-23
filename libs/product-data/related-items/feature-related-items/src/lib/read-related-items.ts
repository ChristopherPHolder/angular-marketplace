/** One line of “Related items”. */
export interface RelatedItemsRow {
  readonly id: string;
  readonly item: string;
  readonly goes: string;
  readonly relation: string;
  readonly shown: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readRelatedItemsRows(
  kept: unknown,
): readonly RelatedItemsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isRelatedItemsRow) : [];
}

function isRelatedItemsRow(row: unknown): row is RelatedItemsRow {
  const { id, item } = (row ?? {}) as Partial<RelatedItemsRow>;
  return typeof id === 'string' && typeof item === 'string';
}
