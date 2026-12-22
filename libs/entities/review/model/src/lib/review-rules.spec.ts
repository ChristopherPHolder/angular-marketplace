import type { Review } from './review';
import {
  averageRating,
  canReviewBecome,
  isReviewOpen,
  nextReviewStatuses,
  ratingCounts,
} from './review-rules';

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
const create = (changes: Partial<Review> = {}): Review => ({
  ...review,
  ...changes,
});

describe('the rules of a review', () => {
  it('goes from pending only where it may', () => {
    const one = create({ status: 'pending' });

    expect(nextReviewStatuses(one)).toEqual(['published', 'rejected']);
    expect(canReviewBecome(one, 'published')).toBe(true);
    expect(canReviewBecome(one, 'hidden')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isReviewOpen(create({ status: 'pending' }))).toBe(true);
    expect(isReviewOpen(create({ status: 'rejected' }))).toBe(false);
  });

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
