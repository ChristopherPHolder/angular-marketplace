import { readSeller } from './read-seller';
import type { Seller } from './seller';

const seller: Seller = {
  id: 'demo:1',
  status: 'active',
  name: 'Fennel & Finch',
  userId: 'demo:1',
  userName: 'Somebody',
  kind: 'private',
  specialties: ['Repairs'],
  city: 'Eastmere',
  rating: 3.4,
  reviews: 0,
  sales: 0,
  answersWithin: 1,
  verified: false,
  joinedAt: '2026-03-09T12:00:00Z',
};

describe(readSeller, () => {
  it('reads whether the phone takes chats', () => {
    const quiet = { ...seller, contactByChat: false };

    expect(readSeller(quiet)).toEqual(quiet);
    expect(readSeller({ ...seller, contactByChat: 'maybe' })).toEqual(seller);
  });

  it('refuses it without a name', () => {
    expect(readSeller({ ...seller, name: undefined })).toBeUndefined();
  });
});
