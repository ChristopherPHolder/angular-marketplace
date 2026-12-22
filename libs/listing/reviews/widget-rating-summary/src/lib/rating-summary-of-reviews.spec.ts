import { summarizeRatings } from './rating-summary-of-reviews';

const reviews = [{ rating: 5 }, { rating: 4 }, { rating: 4 }];

describe(summarizeRatings, () => {
  it('is the average with one digit', () => {
    expect(summarizeRatings(reviews)).toMatchObject({ average: 4.3, total: 3 });
  });

  it('counts how many gave how many stars', () => {
    expect(summarizeRatings(reviews).rows.map(({ count }) => count)).toEqual([
      1, 2, 0, 0, 0,
    ]);
  });
});
