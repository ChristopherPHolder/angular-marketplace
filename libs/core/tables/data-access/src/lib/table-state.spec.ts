import { signal } from '@angular/core';
import { tableState } from './table-state';

describe(tableState, () => {
  it('sorts everything and shows one page of it', () => {
    const { table, shown } = createTable();

    table.sortBy({ key: 'sold', direction: 'descending' });

    expect(shown()).toEqual(['Chair', 'Lamp']);
    expect(table.page()).toMatchObject({ first: 1, last: 2, total: 3 });
  });

  it('goes back to the first page when the order changes', () => {
    const { table, shown } = createTable();
    table.goToPage(2);
    expect(shown()).toEqual(['Rug']);

    table.sortBy({ key: 'sold', direction: 'ascending' });

    expect(table.page().page).toBe(1);
  });

  it('forgets a chosen row that no longer exists', () => {
    const { table, rows } = createTable();
    table.select(new Set(['Lamp', 'Rug']));

    rows.update((all) => all.filter(({ name }) => name !== 'Rug'));

    expect([...table.selected()]).toEqual(['Lamp']);
  });

  it('leaves sorting to the backend when it only has one page', () => {
    const { table, shown } = createTable(90);
    table.select(new Set(['On another page']));

    table.sortBy({ key: 'sold', direction: 'descending' });

    expect(shown()).toEqual(['Lamp', 'Chair', 'Rug']);
    expect(table.page()).toMatchObject({ pages: 45, total: 90 });
    expect(table.selected().size).toBe(1);
  });

  function createTable(total?: number) {
    const rows = signal([
      { name: 'Lamp', sold: 4 },
      { name: 'Chair', sold: 9 },
      { name: 'Rug', sold: 1 },
    ]);
    const table = tableState({
      rows,
      columns: [{ key: 'sold', label: 'Sold', value: ({ sold }) => sold }],
      id: ({ name }) => name,
      pageSize: 2,
      total: total === undefined ? undefined : signal(total),
    });
    return { table, rows, shown: () => table.rows().map(({ name }) => name) };
  }
});
