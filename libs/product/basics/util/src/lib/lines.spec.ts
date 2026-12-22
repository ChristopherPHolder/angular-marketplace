import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { columnFor, linesIn } from './lines';

const HISTORY: AttributeDefinition = {
  name: 'history',
  label: 'History',
  type: 'table',
  settings: {
    columns: [
      { name: 'what', label: 'What', type: 'text' },
      { name: 'day', label: 'Day', type: 'date' },
      { name: 'seen', label: 'Seen', type: 'date' },
    ],
  },
};

describe(linesIn, () => {
  it('goes by the names of the columns', () => {
    const { lines } = linesIn(
      ['New brakes | 2024-03-01', ' | | ', 'Oil | 2025-01-09 | 2025-02-01'],
      HISTORY,
    );

    expect(lines).toEqual([
      { what: 'New brakes', day: '2024-03-01', seen: '' },
      { what: 'Oil', day: '2025-01-09', seen: '2025-02-01' },
    ]);
  });

  it('has none where nobody wrote any', () => {
    expect(linesIn(undefined, HISTORY).lines).toEqual([]);
  });
});

describe(columnFor, () => {
  const { columns } = linesIn([], HISTORY);

  it('takes the one the market named', () => {
    expect(columnFor(columns, 'seen', 'date')?.name).toBe('seen');
  });

  it('finds the next one of that type otherwise', () => {
    const day = columnFor(columns, '', 'date');

    expect(day?.name).toBe('day');
    expect(columnFor(columns, 'gone', 'date', [day])?.name).toBe('seen');
    expect(columnFor(columns, '', 'number')).toBeUndefined();
  });
});
