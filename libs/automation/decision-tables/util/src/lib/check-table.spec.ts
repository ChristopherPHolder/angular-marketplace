import { checkTable, findGaps, isTableReady } from './check-table';
import {
  DecisionTable,
  TableCell,
  TableRow,
  decide,
  readTable,
  rowsFor,
} from './decision-table';
import {
  addColumn,
  addRow,
  changeColumn,
  moveRow,
  removeColumn,
  setCell,
} from './edit-table';

/** What sending something costs: by weight, and how it gets there. */
const line = (
  id: string,
  from: number | undefined,
  to: number | undefined,
  mode: readonly string[] | undefined,
  price: number,
): TableRow => ({
  id,
  when: {
    ...(from === undefined && to === undefined ? {} : { weight: { from, to } }),
    ...(mode ? { mode: { in: mode } } : {}),
  },
  then: { price },
});
const shipping: DecisionTable = {
  inputs: [
    {
      name: 'weight',
      label: 'Weight',
      type: 'number',
      min: 0,
      max: 100,
      unit: 'kg',
    },
    {
      name: 'mode',
      label: 'How it gets there',
      type: 'choice',
      options: ['parcel', 'freight', 'pickup'].map((value) => ({
        value,
        label: value,
      })),
    },
  ],
  outputs: [{ name: 'price', label: 'Costs', type: 'money' }],
  hit: 'only-one',
  rows: [
    line('r1', undefined, undefined, ['pickup'], 0),
    line('r2', 0, 10, ['parcel', 'freight'], 5),
    line('r3', 10, 30, ['parcel', 'freight'], 12),
    line('r4', 30, undefined, ['freight'], 80),
    line('r5', 30, undefined, ['parcel'], 95),
  ],
};
const withRows = (...rows: readonly TableRow[]): DecisionTable => ({
  ...shipping,
  rows,
});
const gapsOf = (table: DecisionTable) =>
  findGaps(table).map(({ when }) => when);

describe(checkTable, () => {
  it('finds nothing in a table that answers everything once', () => {
    expect(checkTable(shipping)).toEqual([]);
  });

  it('finds what no line fits, in as few pieces as possible', () => {
    const [pickup, light, , heavy] = shipping.rows;

    expect(gapsOf(withRows(pickup, light, heavy))).toEqual([
      { weight: { from: 10, to: 30 }, mode: { in: ['parcel', 'freight'] } },
      { weight: { from: 30 }, mode: { in: ['parcel'] } },
    ]);
    expect(gapsOf(withRows())).toEqual([{}]);
  });

  it('knows that the highest number is one there can be', () => {
    expect(gapsOf(withRows(line('r1', 0, 100, undefined, 5)))).toEqual([
      { weight: { from: 100 } },
    ]);
  });

  it('keeps two answers for the same thing apart from saying it twice', () => {
    const clash = withRows(...shipping.rows, line('r6', 25, 40, ['parcel'], 1));
    const twice = withRows(
      ...shipping.rows.slice(0, 3),
      line('r4', 20, undefined, ['parcel', 'freight'], 12),
    );

    expect(checkTable(clash)).toMatchObject([
      {
        kind: 'overlap',
        level: 'error',
        rowIds: ['r3', 'r6'],
        when: { weight: { from: 25, to: 30 }, mode: { in: ['parcel'] } },
      },
      {
        kind: 'overlap',
        level: 'error',
        rowIds: ['r5', 'r6'],
        values: { one: 5, other: 6 },
      },
    ]);
    expect(isTableReady(checkTable(twice))).toBe(true);
  });

  it('allows overlaps where the first line counts, but none that never does', () => {
    const table = {
      ...withRows(...shipping.rows, line('r6', 5, 20, ['parcel'], 1)),
      hit: 'first' as const,
    };
    const impossible = {
      ...withRows(
        line('r1', 200, 300, undefined, 1),
        line('r2', undefined, undefined, undefined, 2),
      ),
      hit: 'first' as const,
    };

    // Lines 2 and 3 cover the new one together, neither does alone.
    expect(checkTable(table)).toMatchObject([
      { kind: 'never', rowIds: ['r6'], values: { line: 6 } },
    ]);
    expect(checkTable(impossible)).toMatchObject([
      { kind: 'never', rowIds: ['r1'], text: 'Line {line} can never fit' },
    ]);
  });

  it('asks for the answers before it looks at the lines', () => {
    const unanswered = withRows({ id: 'r1', when: {}, then: {} });

    expect(checkTable(unanswered)).toMatchObject([
      {
        kind: 'incomplete',
        rowIds: ['r1'],
        values: { line: 1, column: 'Costs' },
      },
    ]);
    expect(checkTable({ ...shipping, inputs: [] })).toMatchObject([
      { text: 'Say what it looks at' },
    ]);
  });

  it('does not call a table complete because of a line for one text', () => {
    const table: DecisionTable = {
      ...shipping,
      inputs: [
        { name: 'city', label: 'City', type: 'text' },
        { name: 'gift', label: 'A gift', type: 'yes-no' },
      ],
      rows: [
        { id: 'r1', when: { city: { in: ['Eastmere'] } }, then: { price: 1 } },
        { id: 'r2', when: { gift: { is: true } }, then: { price: 2 } },
      ],
    };

    expect(checkTable(table)).toMatchObject([
      { kind: 'gap', when: { gift: { is: false } } },
    ]);
  });
});

describe(decide, () => {
  it('takes the first line that fits', () => {
    expect(decide(shipping, { weight: 10, mode: 'parcel' })?.answer).toEqual({
      price: 12,
    });
    expect(decide(shipping, { weight: 9.99, mode: 'parcel' })?.row.id).toBe(
      'r2',
    );
    expect(decide(shipping, { mode: 'pickup' })?.answer).toEqual({ price: 0 });
  });

  it('says nothing when it doesn’t know enough', () => {
    expect(decide(shipping, { mode: 'parcel' })).toBeUndefined();
    expect(decide(shipping, { weight: 4, mode: 'by boat' })).toBeUndefined();
    expect(
      rowsFor(withRows(...shipping.rows, line('r6', 0, 5, undefined, 1)), {
        weight: 4,
        mode: 'parcel',
      }).map(({ id }) => id),
    ).toEqual(['r2', 'r6']);
  });
});

describe('changing a table', () => {
  it('turns a gap into a line that closes it', () => {
    const table = withRows(...shipping.rows.slice(0, 4));
    const [gap] = findGaps(table);

    const closed = addRow(table, { when: gap.when, then: { price: 95 } });

    expect(closed.rows.at(-1)?.id).toBe('r5');
    expect(checkTable(closed)).toEqual([]);
  });

  it('moves lines and empties cells', () => {
    const moved = moveRow(shipping, 4, 0);

    expect(moved.rows.map(({ id }) => id)).toEqual([
      'r5',
      'r1',
      'r2',
      'r3',
      'r4',
    ]);
    expect(setCell(shipping, 'r1', 'mode', undefined).rows[0].when).toEqual({});
  });

  it('forgets what no longer makes sense for a column', () => {
    const freight: TableCell = { in: ['freight'] };
    const withoutParcels = changeColumn(shipping, 'inputs', 'mode', {
      options: [{ value: 'freight', label: 'Freight' }],
    });

    expect(withoutParcels.rows.map(({ when }) => when['mode'])).toEqual([
      undefined,
      freight,
      freight,
      freight,
      undefined,
    ]);
    expect(
      changeColumn(shipping, 'inputs', 'weight', { type: 'yes-no' }).rows[1]
        .when,
    ).toEqual({ mode: shipping.rows[1].when['mode'] });
    expect(
      removeColumn(shipping, 'outputs', 'price').rows.every(
        ({ then }) => !('price' in then),
      ),
    ).toBe(true);
    expect(
      addColumn(shipping, 'outputs', {
        name: 'weight',
        label: 'Weight',
        type: 'number',
      }).outputs[1].name,
    ).toBe('weight-2');
  });
});

describe(readTable, () => {
  it('opens whatever was kept, without the parts that make no sense', () => {
    const rows = [
      {
        when: {
          weight: { from: 'x' },
          mode: { in: ['parcel'] },
          other: { is: true },
        },
        then: { price: 4, more: 1 },
      },
      'line',
    ];

    expect(readTable({ ...shipping, rows }).rows).toEqual([
      { id: 'r1', when: { mode: { in: ['parcel'] } }, then: { price: 4 } },
      { id: 'r2', when: {}, then: {} },
    ]);
    expect(readTable(null)).toEqual({
      inputs: [],
      outputs: [],
      hit: 'first',
      rows: [],
    });
  });
});
