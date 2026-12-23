/** One line of “Groups”. */
export interface GroupsRow {
  readonly id: string;
  readonly group: string;
  readonly about: string;
  readonly people: number;
  readonly place: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readGroupsRows(kept: unknown): readonly GroupsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isGroupsRow) : [];
}

function isGroupsRow(row: unknown): row is GroupsRow {
  const { id, group } = (row ?? {}) as Partial<GroupsRow>;
  return typeof id === 'string' && typeof group === 'string';
}
