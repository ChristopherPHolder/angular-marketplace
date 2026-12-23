/** One line of “Reply templates”. */
export interface ReplyTemplatesRow {
  readonly id: string;
  readonly name: string;
  readonly topic: string;
  readonly used: number;
  readonly changed: string;
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readReplyTemplatesRows(
  kept: unknown,
): readonly ReplyTemplatesRow[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(isReplyTemplatesRow) : [];
}

function isReplyTemplatesRow(row: unknown): row is ReplyTemplatesRow {
  const { id, name } = (row ?? {}) as Partial<ReplyTemplatesRow>;
  return typeof id === 'string' && typeof name === 'string';
}
