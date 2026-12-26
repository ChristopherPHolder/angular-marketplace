import {
  chunk,
  compareBy,
  groupBy,
  indexBy,
  moveItem,
  shuffle,
  toggleItem,
  uniqueBy,
} from './collections';

const chair = { id: 'chair', room: 2, price: 40 };
const table = { id: 'table', room: 1, price: 90 };
const lamp = { id: 'lamp', room: 2, price: undefined };

describe('collections', () => {
  it('groups in the order things were found', () => {
    expect([...groupBy([chair, table, lamp], ({ room }) => room)]).toEqual([
      [2, [chair, lamp]],
      [1, [table]],
    ]);
  });

  it('finds things by their id', () => {
    expect(indexBy([chair, table], ({ id }) => id).get('table')).toBe(table);
  });

  it('keeps the first of its kind', () => {
    expect(uniqueBy([chair, table, lamp], ({ room }) => room)).toEqual([
      chair,
      table,
    ]);
  });

  it('cuts a list into pieces', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(() => chunk([1], 0)).toThrow("Can't make pieces of 0");
  });

  it('moves things in both directions, and never out of the list', () => {
    expect(moveItem(['a', 'b', 'c'], 0, 2)).toEqual(['b', 'c', 'a']);
    expect(moveItem(['a', 'b', 'c'], 2, -1)).toEqual(['c', 'a', 'b']);
    expect(moveItem(['a', 'b', 'c'], 7, 0)).toEqual(['a', 'b', 'c']);
  });

  it('switches a choice on and off', () => {
    expect(toggleItem(['red'], 'blue')).toEqual(['red', 'blue']);
    expect(toggleItem(['red', 'blue'], 'red')).toEqual(['blue']);
  });
});

describe(compareBy, () => {
  it('goes on to the next value when the first is the same', () => {
    expect(
      [chair, table, { ...chair, price: 10 }].toSorted(
        compareBy(
          ({ room }) => -room,
          ({ price }) => price,
        ),
      ),
    ).toEqual([{ ...chair, price: 10 }, chair, table]);
  });

  it('puts what is unknown last and reads numbers in texts', () => {
    expect([lamp, table].toSorted(compareBy(({ price }) => price))).toEqual([
      table,
      lamp,
    ]);
    expect(['Size 10', 'Size 9'].toSorted(compareBy((size) => size))).toEqual([
      'Size 9',
      'Size 10',
    ]);
  });

  it('mixes everything up, and the same way for the same seed', () => {
    const items = Array.from({ length: 20 }, (_, index) => index);

    const mixed = shuffle(items, 7);

    expect(mixed).not.toEqual(items);
    expect(mixed.toSorted((one, other) => one - other)).toEqual(items);
    expect(shuffle(items, 7)).toEqual(mixed);
    expect(shuffle(items, 8)).not.toEqual(mixed);
  });
});
