import type {
  DecisionTable,
  TableCell,
  TableColumn,
  TableRow,
} from './decision-table';

/** `r4`, when `r3` was the last one. */
export function nextRowId({ rows }: DecisionTable): string {
  const numbers = rows.map(({ id }) => Number(/^r(\d+)$/.exec(id)?.[1] ?? 0));
  return `r${Math.max(0, ...numbers) + 1}`;
}

/** Adds a line at the end, or before another one. For a gap, it starts with when that happens. */
export function addRow(
  table: DecisionTable,
  row: Partial<Omit<TableRow, 'id'>> = {},
  at = table.rows.length,
): DecisionTable {
  const made: TableRow = { when: {}, then: {}, ...row, id: nextRowId(table) };
  return { ...table, rows: table.rows.toSpliced(at, 0, made) };
}

export function removeRow(table: DecisionTable, id: string): DecisionTable {
  return { ...table, rows: table.rows.filter((row) => row.id !== id) };
}

/** With `first`, the order decides which one counts. */
export function moveRow(
  table: DecisionTable,
  from: number,
  to: number,
): DecisionTable {
  const row = table.rows[from];
  if (!row || from === to) return table;
  return {
    ...table,
    rows: table.rows.toSpliced(from, 1).toSpliced(to, 0, row),
  };
}

/** Says when a line fits. Without a cell, it fits always. */
export function setCell(
  table: DecisionTable,
  rowId: string,
  column: string,
  cell: TableCell | undefined,
): DecisionTable {
  return changeRow(table, rowId, ({ when: { [column]: _, ...others } }) => ({
    when: cell ? { ...others, [column]: cell } : others,
  }));
}

export function setAnswer(
  table: DecisionTable,
  rowId: string,
  column: string,
  answer: string | number | boolean | undefined,
): DecisionTable {
  return changeRow(table, rowId, ({ then: { [column]: _, ...others } }) => ({
    then: answer === undefined ? others : { ...others, [column]: answer },
  }));
}

function changeRow(
  table: DecisionTable,
  id: string,
  change: (row: TableRow) => Partial<TableRow>,
): DecisionTable {
  return {
    ...table,
    rows: table.rows.map((row) =>
      row.id === id ? { ...row, ...change(row) } : row,
    ),
  };
}

type Side = 'inputs' | 'outputs';

/** A new column gets a name of its own, which no other one has on either side. */
export function addColumn(
  table: DecisionTable,
  side: Side,
  column: Omit<TableColumn, 'name'> & { readonly name?: string },
): DecisionTable {
  const taken = new Set(
    [...table.inputs, ...table.outputs].map(({ name }) => name),
  );
  let name = column.name ?? 'column';
  for (let number = 2; taken.has(name); number++) {
    name = `${column.name ?? 'column'}-${number}`;
  }
  return { ...table, [side]: [...table[side], { ...column, name }] };
}

/** Another type makes no sense of what was filled in before, so that goes away. */
export function changeColumn(
  table: DecisionTable,
  side: Side,
  name: string,
  changes: Partial<Omit<TableColumn, 'name'>>,
): DecisionTable {
  const before = table[side].find((one) => one.name === name);
  if (!before) return table;
  const after = { ...before, ...changes };
  const changed = {
    ...table,
    [side]: table[side].map((one) => (one === before ? after : one)),
  };
  const numbers = ['number', 'money'];
  const isSameKind =
    before.type === after.type ||
    (numbers.includes(before.type) && numbers.includes(after.type));
  if (!isSameKind) return withoutColumn(changed, name);
  return after.type === 'choice' ? withoutOldOptions(changed, after) : changed;
}

export function removeColumn(
  table: DecisionTable,
  side: Side,
  name: string,
): DecisionTable {
  return withoutColumn(
    { ...table, [side]: table[side].filter((one) => one.name !== name) },
    name,
  );
}

const withoutColumn = (table: DecisionTable, name: string): DecisionTable =>
  table.rows.reduce(
    (all, { id }) =>
      setAnswer(setCell(all, id, name, undefined), id, name, undefined),
    table,
  );

/** Nobody can choose an option any more that isn't there. */
function withoutOldOptions(
  table: DecisionTable,
  { name, options = [] }: TableColumn,
): DecisionTable {
  const isLeft = (value: unknown) => options.some((one) => one.value === value);
  return table.rows.reduce((all, { id, when, then }) => {
    const cell = when[name];
    const left = cell && 'in' in cell ? cell.in.filter(isLeft) : [];
    const next =
      cell && setCell(all, id, name, left.length ? { in: left } : undefined);
    const known = next ?? all;
    return name in then && !isLeft(then[name])
      ? setAnswer(known, id, name, undefined)
      : known;
  }, table);
}
