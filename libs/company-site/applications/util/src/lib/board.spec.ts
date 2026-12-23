import { boardOf, countLate } from './board';

const ago = (days: number) =>
  new Date(Date.now() - days * 86_400_000).toISOString();

describe(boardOf, () => {
  it('has everybody where they stand, the longest wait first', () => {
    const board = boardOf([
      { id: 'demo:1', status: 'new', updatedAt: ago(1) },
      { id: 'demo:2', status: 'new', updatedAt: ago(9) },
      { id: 'demo:3', status: 'rejected', updatedAt: ago(1) },
      { id: 'demo:4', status: 'offer', updatedAt: ago(1) },
    ]);

    expect(
      board.map(({ id, cards }) => [id, cards.map((card) => card.id)]),
    ).toEqual([
      ['new', ['demo:2', 'demo:1']],
      ['screening', []],
      ['interview', []],
      ['offer', ['demo:4']],
      ['hired', []],
    ]);
  });
});

describe(countLate, () => {
  it('counts nobody who has an answer', () => {
    expect(
      countLate([
        { status: 'new', updatedAt: ago(30) },
        { status: 'rejected', updatedAt: ago(30) },
        { status: 'new', updatedAt: ago(1) },
      ]),
    ).toBe(1);
  });
});
