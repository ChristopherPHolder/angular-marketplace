import { readReview } from './read-review';
import { reviewWords, selectReviews } from './select-reviews';
import type { Review } from './review';

const review: Review = {
  id: 'demo:1',
  status: 'pending',
  rating: 1,
  title: 'Exactly as described',
  text: 'Quick answers, careful packing and no surprises.',
  authorId: 'demo:1',
  authorName: 'Somebody',
  listingId: 'demo:1',
  listingName: 'Somebody',
  sellerId: 'demo:1',
  sellerName: 'Somebody',
  pictures: [],
  verified: false,
  helpful: 0,
  writtenAt: '2026-03-09T12:00:00Z',
};

describe(readReview, () => {
  it('reads what we send, and nothing else', () => {
    expect(readReview({ ...review, surprise: true })).toEqual(review);
  });

  it('refuses it without rating', () => {
    expect(readReview({ ...review, rating: undefined })).toBeUndefined();
    expect(readReview({ ...review, status: 'made-up' })).toBeUndefined();
    expect(readReview('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readReview({ ...review, answer: Symbol() })).toEqual(review);
  });
});

describe(selectReviews, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...review, id: `demo:${id}` }));
    const all = [review, ...others];

    expect(reviewWords(review)).toContain('Exactly as described');
    expect(
      selectReviews(all, { text: 'exactly', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectReviews(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectReviews(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
