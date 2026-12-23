import { enoughFor, partsIn } from './scale-amount';

const LINES = {
  columns: [
    { name: 'what', label: 'Ingredient', type: 'text' as const },
    { name: 'much', label: 'Amount', type: 'text' as const },
  ],
  lines: [
    { what: 'Rice', much: '300 g' },
    { what: 'Salt', much: 'a pinch' },
    { what: '', much: '3' },
  ],
};

describe(partsIn, () => {
  it('reads the amounts it understands, and keeps the others', () => {
    expect(partsIn(LINES, { name: '', amount: '' })).toEqual([
      { name: 'Rice', amount: { value: 300, unit: 'g' }, written: '300 g' },
      { name: 'Salt', amount: undefined, written: 'a pinch' },
    ]);
  });

  it('takes the unit of a column with numbers', () => {
    const columns = [
      LINES.columns[0],
      { name: 'parts', label: 'Parts', type: 'number' as const, unit: 'ml' },
    ];
    const lines = [{ what: 'Hardener', parts: '40' }];

    expect(partsIn({ columns, lines }, { name: '', amount: '' })).toEqual([
      { name: 'Hardener', amount: { value: 40, unit: 'ml' }, written: '40' },
    ]);
  });

  it('needs a name and an amount', () => {
    const columns = LINES.columns.slice(0, 1);

    expect(partsIn({ ...LINES, columns }, { name: '', amount: '' })).toEqual(
      [],
    );
  });
});

describe(enoughFor, () => {
  it.each([
    [450, 300, { count: 4, step: 1 }, 6],
    [400, 300, { count: 4, step: 1 }, 5],
    [0.3, 0.1, { count: 1, step: 0.5 }, 3],
    [10, 300, { count: 4, step: 1 }, 0],
  ])('with %f of %f is enough for %o: %f', (has, needed, usual, count) => {
    expect(enoughFor(has, needed, usual)).toBe(count);
  });
});
