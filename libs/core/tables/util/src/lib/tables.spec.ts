import { pageAt, pageOf } from './paging';
import { selectionState, toggle, toggleAll, toggleRange } from './selection';
import { nextSort, sortRows, sortedBy } from './sorting';

describe(nextSort, () => {
  it('goes up, down and back to the original order', () => {
    const up = nextSort(undefined, 'price');
    const down = nextSort(up, 'price');

    expect(up).toEqual({ key: 'price', direction: 'ascending' });
    expect(down).toEqual({ key: 'price', direction: 'descending' });
    expect(nextSort(down, 'price')).toBeUndefined();
    expect(nextSort(down, 'title')).toEqual({
      key: 'title',
      direction: 'ascending',
    });
  });
});

describe(sortedBy, () => {
  it('reads the order as addresses write it', () => {
    const rows = [{ price: 5 }, { price: 40 }, { price: 9 }];

    expect(sortedBy(rows, 'price')).toEqual([
      { price: 5 },
      { price: 9 },
      { price: 40 },
    ]);
    expect(sortedBy(rows, '-price')[0]).toEqual({ price: 40 });
    expect(sortedBy(rows, '')).toBe(rows);
  });
});

describe(sortRows, () => {
  const columns = [
    { key: 'name', label: 'Name', value: (row: Row) => row.name },
    { key: 'sold', label: 'Sold', value: (row: Row) => row.sold },
  ];
  const rows: Row[] = [
    { name: 'Lamp 10', sold: undefined },
    { name: 'Äpfel', sold: 3 },
    { name: 'lamp 9', sold: 12 },
  ];

  it('sorts words the way people do', () => {
    const sorted = sortRows(rows, columns, {
      key: 'name',
      direction: 'ascending',
    });

    expect(sorted.map(({ name }) => name)).toEqual([
      'Äpfel',
      'lamp 9',
      'Lamp 10',
    ]);
  });

  it('keeps rows without a value at the end', () => {
    const sorted = sortRows(rows, columns, {
      key: 'sold',
      direction: 'descending',
    });

    expect(sorted.map(({ sold }) => sold)).toEqual([12, 3, undefined]);
  });

  interface Row {
    readonly name: string;
    readonly sold: number | undefined;
  }
});

describe(pageAt, () => {
  it('says which rows are shown', () => {
    expect(pageAt(3, 20, 45)).toEqual({
      page: 3,
      pages: 3,
      first: 41,
      last: 45,
      total: 45,
    });
  });

  it('stays on the last page when rows disappear', () => {
    expect(pageAt(9, 20, 25)).toMatchObject({ page: 2, pages: 2 });
  });

  it('has one empty page when there is nothing', () => {
    expect(pageAt(1, 20, 0)).toMatchObject({ pages: 1, first: 0, last: 0 });
  });
});

describe(pageOf, () => {
  it('takes one page of rows that are here already', () => {
    expect(pageOf(['a', 'b', 'c'], { page: 2, pageSize: 2 })).toEqual({
      items: ['c'],
      total: 3,
      page: 2,
      pageSize: 2,
    });
  });

  it('is empty when there is nothing', () => {
    expect(pageOf([], {})).toMatchObject({ items: [], total: 0, page: 1 });
  });
});

describe(toggleAll, () => {
  it('completes a page that is partly chosen, and keeps other pages', () => {
    const chosen = toggleAll(new Set(['a', 'z']), ['a', 'b']);

    expect([...chosen]).toEqual(['a', 'z', 'b']);
    expect([...toggleAll(chosen, ['a', 'b'])]).toEqual(['z']);
  });
});

describe(toggleRange, () => {
  it('chooses everything in between, also upwards', () => {
    const chosen = toggleRange(new Set(['d']), ['a', 'b', 'c', 'd'], 'd', 'b');

    expect([...chosen].sort()).toEqual(['b', 'c', 'd']);
  });

  it('chooses one row when the other is on another page', () => {
    expect([...toggleRange(new Set(), ['a', 'b'], 'z', 'b')]).toEqual(['b']);
  });
});

describe(selectionState, () => {
  it('looks at this page only', () => {
    expect(selectionState(toggle(new Set(), 'z'), ['a', 'b'])).toBe('none');
    expect(selectionState(new Set(['a']), ['a', 'b'])).toBe('some');
  });
});
