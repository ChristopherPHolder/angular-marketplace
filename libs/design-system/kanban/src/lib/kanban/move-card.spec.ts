import { moveCard, placeOf } from './move-card';

describe(moveCard, () => {
  const columns = [
    { id: 'new', label: 'New', cards: ['Kayak', 'Tent'] },
    { id: 'packed', label: 'Packed', cards: ['Lamp'] },
    { id: 'sent', label: 'Sent', cards: [] },
  ];

  it('moves a card to another column', () => {
    const moved = moveCard(columns, 'Kayak', { column: 'packed', index: 1 });

    expect(moved.map(({ cards }) => cards)).toEqual([
      ['Tent'],
      ['Lamp', 'Kayak'],
      [],
    ]);
  });

  it('puts a card last when the column is shorter than asked for', () => {
    const moved = moveCard(columns, 'Tent', { column: 'packed', index: 9 });

    expect(placeOf(moved, 'Tent')).toEqual({ column: 'packed', index: 1 });
  });

  it('leaves the columns it has nothing to do with as they are', () => {
    const moved = moveCard(columns, 'Kayak', { column: 'new', index: 1 });

    expect(moved[0].cards).toEqual(['Tent', 'Kayak']);
    expect(moved[1]).toBe(columns[1]);
  });
});
