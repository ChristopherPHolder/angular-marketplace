import { RowColumn, cellsOf, rowOf } from './rows';

const columns: readonly RowColumn[] = [
  { name: 'day', label: 'Day', type: 'date' },
  { name: 'work', label: 'Work', type: 'text' },
  { name: 'distance', label: 'Distance', type: 'number' },
];

describe(rowOf, () => {
  it('puts a line into one text', () => {
    expect(rowOf(['2024-03-01', ' New brakes ', '84000'])).toBe(
      '2024-03-01 | New brakes | 84000',
    );
  });

  it('keeps a stroke somebody types from starting another cell', () => {
    const row = rowOf(['2024-03-01', 'Oil | filter', '']);

    expect(cellsOf(row, columns)).toEqual(['2024-03-01', 'Oil / filter', '']);
  });

  it('is empty when nobody filled in anything', () => {
    expect(rowOf(['', '  ', ''])).toBe('');
  });
});

describe(cellsOf, () => {
  it('has a cell for every column, whatever was written before', () => {
    expect(cellsOf('2024-03-01|New brakes', columns)).toEqual([
      '2024-03-01',
      'New brakes',
      '',
    ]);
    expect(cellsOf('2024-03-01 | Tyres | 12 | extra', columns)).toEqual([
      '2024-03-01',
      'Tyres',
      '12',
    ]);
  });
});
