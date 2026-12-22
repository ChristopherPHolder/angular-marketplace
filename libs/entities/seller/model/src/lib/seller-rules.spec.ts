import type { Seller } from './seller';
import {
  canSellerBecome,
  isSellerNew,
  isSellerOpen,
  isTopSeller,
  nextSellerStatuses,
} from './seller-rules';

const seller: Seller = {
  id: 'demo:1',
  status: 'pending',
  name: 'Fennel & Finch',
  userId: 'demo:1',
  userName: 'Somebody',
  kind: 'private',
  specialties: ['Fast answers'],
  city: 'Eastmere',
  rating: 3.4,
  reviews: 0,
  sales: 0,
  answersWithin: 1,
  verified: false,
  joinedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Seller> = {}): Seller => ({
  ...seller,
  ...changes,
});

describe('the rules of a seller', () => {
  it('goes from pending only where it may', () => {
    const one = create({ status: 'pending' });

    expect(nextSellerStatuses(one)).toEqual(['active', 'blocked']);
    expect(canSellerBecome(one, 'active')).toBe(true);
    expect(canSellerBecome(one, 'away')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isSellerOpen(create({ status: 'pending' }))).toBe(true);
    expect(isSellerOpen(create({ status: 'closed' }))).toBe(false);
  });

  it('needs enough reviews to be at the top', () => {
    expect(isTopSeller(create({ rating: 4.9, reviews: 80 }))).toBe(true);
    expect(isTopSeller(create({ rating: 5, reviews: 2 }))).toBe(false);
  });

  it('is new until people bought there', () => {
    expect(isSellerNew(create({ reviews: 0, sales: 0 }))).toBe(true);
    expect(isSellerNew(create({ reviews: 0, sales: 40 }))).toBe(false);
  });
});
