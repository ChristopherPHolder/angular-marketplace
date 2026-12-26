import { OwnColumn } from '../pages';

/** One line of a list somebody keeps, by the names of its columns. */
export type OwnRow = Readonly<Record<string, string | number | boolean>> & {
  readonly id: string;
};

const TYPES = {
  text: 'string',
  number: 'number',
  date: 'string',
  yes: 'boolean',
} as const;

/** What the backend kept. Lines nobody can make sense of are left out. */
export function readOwnRows(
  kept: unknown,
  [first]: readonly OwnColumn[],
): readonly OwnRow[] {
  const rows = (kept as { readonly rows?: unknown } | undefined)?.rows;
  if (!Array.isArray(rows)) return [];
  return rows.filter(
    (row): row is OwnRow =>
      typeof row?.id === 'string' &&
      typeof row[first.name] === TYPES[first.type],
  );
}
