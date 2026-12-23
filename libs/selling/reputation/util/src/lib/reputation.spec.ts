import { fiveStarsUntil, reputationFrom, reviewsByMonth } from './reputation';

const review = (rating: number, writtenAt = '2026-03-01', answer?: string) => ({
  rating,
  writtenAt: `${writtenAt}T12:00:00Z`,
  answer,
});

describe(reputationFrom, () => {
  it('sums up what people said, and how much was answered', () => {
    expect(
      reputationFrom([review(5, undefined, 'Thank you!'), review(4)]),
    ).toMatchObject({ count: 2, average: 4.5, answered: 0.5 });
  });

  it('has no average without reviews', () => {
    expect(reputationFrom([])).toMatchObject({
      count: 0,
      average: undefined,
      answered: 0,
    });
  });
});

describe(reviewsByMonth, () => {
  it('goes back over the turn of a year, with gaps', () => {
    expect(
      reviewsByMonth(
        [review(5, '2025-12-31'), review(3, '2025-12-01'), review(2)],
        4,
        new Date('2026-03-09T12:00:00Z'),
      ),
    ).toEqual([
      { from: '2025-12-01', average: 4 },
      { from: '2026-01-01', average: null },
      { from: '2026-02-01', average: null },
      { from: '2026-03-01', average: 2 },
    ]);
  });
});

describe(fiveStarsUntil, () => {
  it('counts how many happy people it takes', () => {
    expect(fiveStarsUntil(4.5, { average: 4, count: 10 })).toBe(10);
    expect(fiveStarsUntil(4.5, { average: 4.4, count: 10 })).toBe(2);
  });

  it('needs nobody when it is that good, or nobody has said anything', () => {
    expect(fiveStarsUntil(4.5, { average: 4.6, count: 10 })).toBe(0);
    expect(fiveStarsUntil(4.5, { count: 0 })).toBe(0);
  });
});
