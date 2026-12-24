import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoGuideSource } from '@marketplace/sources/demo/guide';
import { createDemoListingSource } from '@marketplace/sources/demo/listing';
import { createDemoReviewSource } from '@marketplace/sources/demo/review';
import { createDemoSellerSource } from '@marketplace/sources/demo/seller';
import { fixedClock } from '@marketplace/toolkit/testing';
import {
  type OwnRecords,
  createDemoConnection,
} from '@marketplace/sources/demo/connection';

const boats = mergeConfiguration({
  market: 'boats',
  currency: 'MXN',
  catalog: { boat: { label: 'Boat', attributes: [] } },
});

describe('a market with records of its own', () => {
  it('starts with those, and with nothing made up next to them', async () => {
    const connection = setup();

    const listings = await createDemoListingSource(boats, connection).list();
    const sellers = await createDemoSellerSource(boats, connection).list();
    const guides = await createDemoGuideSource(boats, connection).list();
    const reviews = await createDemoReviewSource(boats, connection).list();

    expect(listings.items).toMatchObject([
      { title: 'Sloop', sellerName: 'The Pier', categoryName: 'Boats' },
    ]);
    expect(sellers.items).toMatchObject([
      { name: 'The Pier', userName: 'The Pier' },
    ]);
    expect(guides.total + reviews.total).toBe(0);
  });

  it('lets people add to them, under a number nobody has', async () => {
    const source = createDemoListingSource(boats, setup());
    const [{ id: _, ...sloop }] = (await source.list()).items;

    const { id } = await source.create({ ...sloop, title: 'Dinghy' });

    expect(id).toBe('demo:26871');
  });

  it('refuses a listing of a seller who isn’t there', () => {
    expect(() => setup({ ...records, sellers: [] }).market(boats)).toThrow(
      'demo:26870 names demo:7',
    );
  });
});

const records: OwnRecords = {
  categories: [{ id: 'demo:1', name: 'Boats', type: 'boat' }],
  sellers: [
    {
      id: 'demo:7',
      userId: 'demo:1007',
      name: 'The Pier',
      status: 'active',
      kind: 'professional',
      specialties: [],
      city: 'Eastmere',
      rating: 0,
      reviews: 0,
      sales: 0,
      answersWithin: 24,
      verified: false,
      joinedAt: '2024-01-01T00:00:00.000Z',
    },
  ],
  listings: [
    {
      id: 'demo:26870',
      status: 'live',
      type: 'boat',
      title: 'Sloop',
      price: { amount: 27_000, currency: 'USD' },
      per: 'once',
      saleMode: 'fixed-price',
      sellerId: 'demo:7',
      categoryId: 'demo:1',
      attributes: {},
      pictures: [],
      location: {
        city: 'Eastmere',
        country: 'AT',
        coordinates: { latitude: 44, longitude: -30 },
      },
      quantity: 1,
      reviews: 0,
      views: 3,
      favorites: 0,
      bids: 0,
      sponsored: false,
      publishedAt: '2026-01-01T00:00:00.000Z',
    },
  ],
};

function setup(own = records) {
  return createDemoConnection({
    now: fixedClock().now,
    recordsOf: (market) => (market === 'boats' ? own : undefined),
  });
}
