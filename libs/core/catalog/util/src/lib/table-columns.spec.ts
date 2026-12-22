import { columnsOf, mostLinesOf } from './table-columns';

describe('core/catalog table columns', () => {
  it('reads the columns a market wrote', () => {
    const columns = [
      { name: 'when', label: 'Day', type: 'date', required: true },
      { label: 'Read off', type: 'number', unit: 'km' },
      { label: 'Kind', options: ['Repair', { value: 'mot', label: 'Check' }] },
    ];

    expect(columnsOf({ label: 'Service', settings: { columns } })).toEqual([
      { name: 'when', label: 'Day', type: 'date', required: true },
      { name: 'read-off', label: 'Read off', type: 'number', unit: 'km' },
      {
        name: 'kind',
        label: 'Kind',
        type: 'text',
        options: [
          { value: 'Repair', label: 'Repair' },
          { value: 'mot', label: 'Check' },
        ],
      },
    ]);
  });

  it('keeps two columns of one name apart', () => {
    const columns = [{ label: 'Size' }, { label: 'Size' }];

    expect(
      columnsOf({ label: 'Sizes', settings: { columns } }).map(
        ({ name }) => name,
      ),
    ).toEqual(['size', 'size-2']);
  });

  it.each([undefined, {}, { columns: 'Day' }, { columns: [{}, 'Day', null] }])(
    'has one column when the settings are %j',
    (settings) => {
      expect(columnsOf({ label: 'Service', settings })).toEqual([
        { name: 'line', label: 'Service', type: 'text' },
      ]);
    },
  );

  it('limits the lines only when the market did', () => {
    expect(mostLinesOf({ settings: { most: 12 } })).toBe(12);
    expect(mostLinesOf({ settings: { most: -1 } })).toBeUndefined();
    expect(mostLinesOf({})).toBeUndefined();
  });
});
