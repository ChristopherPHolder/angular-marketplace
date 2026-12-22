import { rateTopics, summarizeRatings } from './rating-summary-of-reviews';

const reviews = [
  { rating: 5, text: 'Solid, and worth the price' },
  { rating: 4, text: 'Arrived early' },
  { rating: 4, text: 'A fair price' },
];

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

describe(rateTopics, () => {
  it('goes by the words people use, and leaves out what nobody wrote about', () => {
    const topics = [
      { name: 'Price', words: ['price'] },
      { name: 'Noise', words: ['loud', 'quiet'] },
    ];

    expect(rateTopics(reviews, topics)).toEqual([
      { name: 'Price', average: 4.5, count: 2 },
    ]);
  });
});
