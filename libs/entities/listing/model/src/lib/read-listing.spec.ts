import { readListing } from './read-listing';
import { listingWords, selectListings } from './select-listings';
import type { Listing } from './listing';

const listing: Listing = {
  id: 'demo:1',
  status: 'draft',
  type: 'item',
  title: 'Comet 3',
  price: { amount: 20, currency: 'EUR' },
  per: 'once',
  saleMode: 'fixed-price',
  sellerId: 'demo:1',
  sellerName: 'Somebody',
  categoryId: 'demo:1',
  categoryName: 'Somebody',
  attributes: { color: 'Red' },
  pictures: [],
  location: {
    city: 'Eastmere',
    country: 'AT',
    coordinates: { latitude: 40, longitude: -30 },
  },
  quantity: 1,
  reviews: 0,
  views: 4,
  favorites: 0,
  bids: 0,
  sponsored: false,
  publishedAt: '2026-03-09T12:00:00Z',
};

describe(readListing, () => {
  it('reads what we send, and nothing else', () => {
    expect(readListing({ ...listing, surprise: true })).toEqual(listing);
  });

  it('refuses it without type', () => {
    expect(readListing({ ...listing, type: undefined })).toBeUndefined();
    expect(readListing({ ...listing, status: 'made-up' })).toBeUndefined();
    expect(readListing('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readListing({ ...listing, description: Symbol() })).toEqual(listing);
  });
});

describe(selectListings, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...listing, id: `demo:${id}` }));
    const all = [listing, ...others];

    expect(listingWords(listing)).toContain('Comet 3');
    expect(
      selectListings(all, { text: 'comet', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectListings(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectListings(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
