/** One line of “Data rooms”. */
export interface DataRoomsRow {
  readonly id: string;
  readonly room: string;
  readonly papers: number;
  readonly people: number;
  readonly closes: string;
  readonly open: boolean;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readDataRoomsRows(kept: unknown): readonly DataRoomsRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isDataRoomsRow) : [];
}

function isDataRoomsRow(row: unknown): row is DataRoomsRow {
  const { id, room } = (row ?? {}) as Partial<DataRoomsRow>;
  return typeof id === 'string' && typeof room === 'string';
}
