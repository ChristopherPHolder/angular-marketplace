import { readSeller } from './read-seller';
import { sellerWords, selectSellers } from './select-sellers';
import type { Seller } from './seller';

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

describe(readSeller, () => {
  it('reads what we send, and nothing else', () => {
    expect(readSeller({ ...seller, surprise: true })).toEqual(seller);
  });

  it('refuses it without name', () => {
    expect(readSeller({ ...seller, name: undefined })).toBeUndefined();
    expect(readSeller({ ...seller, status: 'made-up' })).toBeUndefined();
    expect(readSeller('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readSeller({ ...seller, logo: Symbol() })).toEqual(seller);
  });
});

describe(selectSellers, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...seller, id: `demo:${id}` }));
    const all = [seller, ...others];

    expect(sellerWords(seller)).toContain('Fennel & Finch');
    expect(
      selectSellers(all, { text: 'fennel', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectSellers(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectSellers(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
