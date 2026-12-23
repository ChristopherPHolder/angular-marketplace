import { runDataFlow } from './run-data-flow';

describe(runDataFlow, () => {
  it('renames a field and leaves rows without it as they are', () => {
    const { rows } = runDataFlow(
      [{ sku: 'a' }, { name: 'b' }],
      [{ kind: 'rename', from: 'sku', to: 'number' }],
    );

    expect(rows).toEqual([{ number: 'a' }, { name: 'b' }]);
  });

  it('says which step held a row back', () => {
    const { rows, held } = runDataFlow(
      [
        { id: 1, city: 'Harbour' },
        { id: 1, city: 'Harbour' },
        { id: 2, city: '' },
        { id: 3, city: 'Orchard' },
      ],
      [
        { kind: 'require', field: 'city' },
        { kind: 'once', field: 'id' },
        { kind: 'keep', field: 'city', equals: 'Harbour' },
      ],
    );

    expect(rows).toEqual([{ id: 1, city: 'Harbour' }]);
    expect(held.map(({ row, step }) => [row['id'], step])).toEqual([
      [2, 1],
      [1, 2],
      [3, 3],
    ]);
  });
});
