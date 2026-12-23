/** One thing a table looks at or answers. */
export interface TableColumn {
  readonly name: string;
  readonly label: string;
  readonly type: 'number' | 'money' | 'choice' | 'yes-no' | 'text';
  /** Of a choice. Without all of them, nobody can say whether something is missing. */
  readonly options?: readonly {
    readonly value: string;
    readonly label: string;
  }[];
  /** The lowest and highest number there can be. */
  readonly min?: number;
  readonly max?: number;
  /** Shown after the number, such as `kg`. */
  readonly unit?: string;
}

/**
 * When a line applies, for one column. Numbers go from `from` up to, but not
 * including, `to`, so the next line can start where this one ends.
 */
export type TableCell =
  | { readonly from?: number; readonly to?: number }
  | { readonly in: readonly string[] }
  | { readonly is: boolean };

export type TableAnswer = string | number | boolean;

export interface TableRow {
  readonly id: string;
  /** By the name of the column. One that is missing can be anything. */
  readonly when: Readonly<Record<string, TableCell>>;
  readonly then: Readonly<Record<string, TableAnswer>>;
  readonly note?: string;
}

export interface DecisionTable {
  readonly inputs: readonly TableColumn[];
  readonly outputs: readonly TableColumn[];
  /** Whether the first line that fits counts, or only one of them may ever fit. */
  readonly hit: 'first' | 'only-one';
  readonly rows: readonly TableRow[];
}

export const EMPTY_TABLE: DecisionTable = {
  inputs: [],
  outputs: [],
  hit: 'first',
  rows: [],
};

export type TableValues = Readonly<Record<string, TableAnswer>>;

export interface Decision {
  readonly row: TableRow;
  readonly answer: TableValues;
}

/** What the table says about these values. Nothing, when no line fits. */
export function decide(
  table: DecisionTable,
  values: TableValues,
): Decision | undefined {
  const row = table.rows.find((one) => fits(one, table, values));
  return row && { row, answer: row.then };
}

/** Every line that fits, also those after the one that counts. */
export function rowsFor(
  table: DecisionTable,
  values: TableValues,
): readonly TableRow[] {
  return table.rows.filter((row) => fits(row, table, values));
}

const fits = (
  { when }: TableRow,
  { inputs }: DecisionTable,
  values: TableValues,
) =>
  inputs.every(({ name }) => {
    const cell = when[name];
    return !cell || fitsCell(cell, values[name]);
  });

/** What isn't known fits nowhere but in a cell that takes anything. */
export function fitsCell(
  cell: TableCell,
  value: TableAnswer | undefined,
): boolean {
  if ('is' in cell) return value === cell.is;
  if ('in' in cell) return cell.in.includes(String(value));
  const number = typeof value === 'number' ? value : NaN;
  return number >= (cell.from ?? -Infinity) && number < (cell.to ?? Infinity);
}

/** Reads the `definition` of a table. Lines and columns that make no sense are left out. */
export function readTable(definition: unknown): DecisionTable {
  const { inputs, outputs, hit, rows } = recordOf(definition);
  const table = { inputs: columnsIn(inputs), outputs: columnsIn(outputs) };
  return {
    ...table,
    hit: hit === 'only-one' ? 'only-one' : 'first',
    rows: listOf(rows).flatMap((one, index) => {
      const { id, when, then, note } = recordOf(one);
      return [
        {
          id: typeof id === 'string' && id ? id : `r${index + 1}`,
          when: pick(table.inputs, recordOf(when), isCell),
          then: pick(table.outputs, recordOf(then), isAnswer),
          ...(typeof note === 'string' && note ? { note } : {}),
        },
      ];
    }),
  };
}

const TYPES: readonly string[] = [
  'number',
  'money',
  'choice',
  'yes-no',
  'text',
];

function columnsIn(value: unknown): readonly TableColumn[] {
  const known = listOf(value).filter(
    (one): one is TableColumn =>
      typeof recordOf(one)['name'] === 'string' &&
      typeof recordOf(one)['label'] === 'string' &&
      TYPES.includes(String(recordOf(one)['type'])),
  );
  return known.filter(
    ({ name }, index) => known.findIndex((one) => one.name === name) === index,
  );
}

function pick<T>(
  columns: readonly TableColumn[],
  from: Readonly<Record<string, unknown>>,
  isRight: (value: unknown) => value is T,
): Readonly<Record<string, T>> {
  return Object.fromEntries(
    columns.flatMap(({ name }) => {
      const value = from[name];
      return isRight(value) ? [[name, value]] : [];
    }),
  );
}

const isAnswer = (value: unknown): value is TableAnswer =>
  ['string', 'number', 'boolean'].includes(typeof value);

function isCell(value: unknown): value is TableCell {
  const cell = recordOf(value);
  const isLimit = (one: unknown) =>
    one === undefined || typeof one === 'number';
  if ('is' in cell) return typeof cell['is'] === 'boolean';
  if ('in' in cell) {
    return (
      Array.isArray(cell['in']) &&
      cell['in'].every((one) => typeof one === 'string')
    );
  }
  return (
    ('from' in cell || 'to' in cell) &&
    isLimit(cell['from']) &&
    isLimit(cell['to'])
  );
}

const listOf = (value: unknown): readonly unknown[] =>
  Array.isArray(value) ? value : [];
const recordOf = (value: unknown): Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
