import type { Listing } from './listing';
import {
  canListingBecome,
  isAuctionRunning,
  isListingAvailable,
  isListingNew,
  isListingOpen,
  listingPrice,
  nextListingStatuses,
} from './listing-rules';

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
const create = (changes: Partial<Listing> = {}): Listing => ({
  ...listing,
  ...changes,
});

describe('the rules of a listing', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextListingStatuses(one)).toEqual(['review']);
    expect(canListingBecome(one, 'review')).toBe(true);
    expect(canListingBecome(one, 'live')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isListingOpen(create({ status: 'draft' }))).toBe(true);
    expect(isListingOpen(create({ status: 'sold' }))).toBe(false);
  });

  it('is available while it is live and there is one left', () => {
    expect(isListingAvailable({ status: 'live', quantity: 1 })).toBe(true);
    expect(isListingAvailable({ status: 'live', quantity: 0 })).toBe(false);
    expect(isListingAvailable({ status: 'reserved', quantity: 1 })).toBe(false);
  });

  it('is new for three days', () => {
    const one = create({ publishedAt: '2026-03-09T12:00:00Z' });

    expect(isListingNew(one, new Date('2026-03-11T12:00:00Z'))).toBe(true);
    expect(isListingNew(one, new Date('2026-03-13T12:00:00Z'))).toBe(false);
  });

  it('has no price when people have to ask for it', () => {
    const price = { amount: 0, currency: 'EUR' };
    const rent = { amount: 900, currency: 'EUR' };

    expect(listingPrice(create({ saleMode: 'contact', price })).onRequest).toBe(
      true,
    );
    expect(
      listingPrice(create({ saleMode: 'contact', price: rent })).onRequest,
    ).toBe(false);
    // Somebody gives it away.
    expect(
      listingPrice(create({ saleMode: 'fixed-price', price })).onRequest,
    ).toBe(false);
  });

  it('has a price tag that says how it is sold', () => {
    const auction = create({
      saleMode: 'auction',
      status: 'live',
      endsAt: '2026-03-10T12:00:00Z',
    });

    expect(listingPrice(auction)).toMatchObject({
      note: 'Highest bid',
      validUntil: '2026-03-10T12:00:00Z',
    });
    expect(listingPrice(create({ saleMode: 'offers' }))).toMatchObject({
      note: 'Price',
      negotiable: true,
    });
    expect(isAuctionRunning(auction, new Date('2026-03-09T12:00:00Z'))).toBe(
      true,
    );
    expect(isAuctionRunning(auction, new Date('2026-03-11T12:00:00Z'))).toBe(
      false,
    );
  });
});
