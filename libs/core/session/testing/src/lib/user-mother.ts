import { SessionUser } from '@marketplace/core/session/util';

/** Made-up people. Say only what the test is about: `userMother.buyer({ name: 'Ada' })`. */
export const userMother = {
  /** May do nothing special. */
  buyer: (changes: Partial<SessionUser> = {}): SessionUser => ({
    id: 'user-1',
    name: 'Ada Buyer',
    permissions: [],
    ...changes,
  }),

  /** Acts for a company, and may sell for it. */
  seller: (changes: Partial<SessionUser> = {}): SessionUser => ({
    id: 'user-2',
    name: 'Ben Seller',
    organization: 'Corner Shop',
    permissions: ['listing.publish', 'order.refund'],
    ...changes,
  }),
};
