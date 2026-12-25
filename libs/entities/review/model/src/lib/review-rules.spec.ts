import { averageRating, ratingCounts } from './review-rules';

describe('the rules of a review', () => {
  it('sums up ratings', () => {
    const reviews = [5, 5, 4].map((rating) => ({ rating }));

    expect(averageRating(reviews)).toBe(4.7);
    expect(averageRating([])).toBeUndefined();
    expect(ratingCounts(reviews).slice(0, 2)).toEqual([
      { stars: 5, count: 2 },
      { stars: 4, count: 1 },
    ]);
  });
});
