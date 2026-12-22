import { RowShape, rowNames, rowsFor, shapeOf } from './row-shape';

const SHAPE: RowShape = {
  rows: 3,
  seats: 4,
  growth: 1,
  naming: 'numbers',
  firstName: '1',
  numbering: 'from-left',
  isStaggered: false,
  aisles: [],
};

describe(rowsFor, () => {
  it('makes rows longer towards the back', () => {
    expect(rowsFor(SHAPE)).toEqual([
      { name: '1', seats: 4 },
      { name: '2', seats: 5 },
      { name: '3', seats: 6 },
    ]);
  });

  it('counts odd seats on one side and even ones on the other', () => {
    expect(rowsFor({ ...SHAPE, rows: 1, numbering: 'even' })).toEqual([
      { name: '1', seats: 4, first: 2, step: 2 },
    ]);
  });

  it('keeps marked seats that are still there', () => {
    const before = [
      {
        name: '1',
        seats: 8,
        marks: [
          { seat: 2, mark: 'wheelchair' as const },
          { seat: 8, mark: 'blocked' as const },
        ],
      },
    ];

    expect(rowsFor({ ...SHAPE, rows: 1 }, before)[0].marks).toEqual([
      { seat: 2, mark: 'wheelchair' },
    ]);
  });

  it('leaves out aisles behind the last seat', () => {
    const rows = rowsFor({ ...SHAPE, rows: 2, aisles: [4] });

    expect(rows.map(({ aisles }) => aisles)).toEqual([undefined, [4]]);
  });

  it.each([
    SHAPE,
    { ...SHAPE, numbering: 'odd' as const, isStaggered: true },
    { ...SHAPE, naming: 'letters' as const, firstName: 'C', aisles: [2] },
  ])('can be read back', (shape) => {
    expect(shapeOf({ rows: rowsFor(shape) })).toEqual(shape);
  });
});

describe(rowNames, () => {
  it('leaves out letters that look like numbers', () => {
    expect(rowNames({ rows: 4, naming: 'letters', firstName: 'H' })).toEqual([
      'H',
      'J',
      'K',
      'L',
    ]);
  });

  it('goes on with two letters', () => {
    expect(rowNames({ rows: 3, naming: 'letters', firstName: 'Y' })).toEqual([
      'Y',
      'Z',
      'AA',
    ]);
  });
});
