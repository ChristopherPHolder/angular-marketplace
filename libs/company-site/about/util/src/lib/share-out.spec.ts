import { shareOut } from './share-out';

describe(shareOut, () => {
  it('leaves nothing over and nothing out', () => {
    const { amounts, rest } = shareOut(9.99, [6.5, 1.4]);

    expect(amounts).toEqual([0.65, 0.14]);
    expect(rest).toBe(9.2);
  });

  it('never gives away more than there is', () => {
    expect(shareOut(100, [80, 40, 10])).toEqual({
      amounts: [80, 20, 0],
      rest: 0,
    });
  });
});
