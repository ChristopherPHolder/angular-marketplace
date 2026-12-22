import { compareLines, compareLists, compareWords, likeness } from './compare';

describe(compareLists, () => {
  it('keeps what both have, in order', () => {
    const pieces = compareLists(['a', 'b', 'c', 'd'], ['a', 'c', 'x', 'd']);

    expect(pieces.map(({ kind, value }) => `${kind} ${value}`)).toEqual([
      'same a',
      'removed b',
      'same c',
      'added x',
      'same d',
    ]);
  });

  it('gives back both lists, whatever is in them', () => {
    const before = [3, 1, 4, 1, 5, 9, 2, 6];
    const after = [2, 7, 1, 8, 2, 8, 1, 5];

    const pieces = compareLists(before, after);

    const without = (kind: string) =>
      pieces.filter((piece) => piece.kind !== kind).map(({ value }) => value);
    expect(without('added')).toEqual(before);
    expect(without('removed')).toEqual(after);
  });

  it('compares things by what makes them the same', () => {
    const pieces = compareLists(
      [{ id: 1, name: 'Old' }],
      [{ id: 1, name: 'New' }],
      ({ id }) => id,
    );

    expect(pieces).toEqual([{ kind: 'same', value: { id: 1, name: 'New' } }]);
  });
});

describe(compareWords, () => {
  it('finds the words that changed', () => {
    expect(compareWords('Oil the old chain.', 'Oil the chain.')).toEqual([
      { kind: 'same', value: 'Oil the ' },
      { kind: 'removed', value: 'old ' },
      { kind: 'same', value: 'chain.' },
    ]);
  });
});

describe(compareLines, () => {
  it('keeps a changed line together', () => {
    const pairs = compareLines(
      'Before winter\nOil the chain\nWait a day',
      'Before winter\nOil the chain well\nWait a day',
    );

    expect(pairs.map(({ kind }) => kind)).toEqual(['same', 'changed', 'same']);
    expect(pairs[1]).toMatchObject({
      before: 'Oil the chain',
      after: 'Oil the chain well',
    });
  });

  it('does not force lines together that have nothing in common', () => {
    const pairs = compareLines('Oil the chain', 'Call us on Monday');

    expect(pairs.map(({ kind }) => kind)).toEqual(['removed', 'added']);
  });

  it('starts from nothing', () => {
    expect(compareLines('', 'New')).toEqual([
      { kind: 'added', after: 'New', words: [{ kind: 'added', value: 'New' }] },
    ]);
  });
});

describe(likeness, () => {
  it('goes from nothing to everything in common', () => {
    expect(likeness('One two', 'One two')).toBe(1);
    expect(likeness('One two', 'Three')).toBe(0);
  });
});
