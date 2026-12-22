import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDealerFeedConnection } from '@marketplace/sources/dealer-feed/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDealerFeedListingSource } from './create-dealer-feed-listing-source';
import { toListing } from './to-listing';

const theirs = {
  id: '7',
  STATUS: 'PREPARED',
  KIND: 'item',
  NAME: 'Comet 3',
  TEXT: 'In very good condition and used with care. Everything shown is included.',
  PRICE: '129,50 EUR',
  LIST_PRICE: '129,50 EUR',
  PRICE_UNIT: 'HOUR',
  SALE_TYPE: 'OFFERS',
  DEALER_NO: '7',
  DEALER_NAME: 'A name',
  GROUP_NO: 'demo:7',
  GROUP_NAME: 'A name',
  FEATURES: '{"gears":7,"frame":"Steel"}',
  PHOTOS: '/pictures/7.jpg',
  VIDEO: '/media/tour.mp4',
  LOCATION: '{"CITY":"Eastmere","COUNTRY":"AT","COORDINATES":"44.12 -30.21"}',
  IN_STOCK: '2',
  STARS: '4',
  STAR_COUNT: '1',
  BIDS: '1',
  OFFER_UNTIL: '09.03.2026',
  TOP_OFFER: 'Y',
  LISTED_ON: '09.03.2026',
} as const;
const ours = {
  id: 'dealer-feed:7',
  status: 'review',
  type: 'item',
  title: 'Comet 3',
  description:
    'In very good condition and used with care. Everything shown is included.',
  price: { amount: 129.5, currency: 'EUR' },
  previousPrice: { amount: 129.5, currency: 'EUR' },
  per: 'hour',
  saleMode: 'offers',
  sellerId: 'dealer-feed:7',
  sellerName: 'A name',
  categoryId: 'demo:7',
  categoryName: 'A name',
  attributes: { gears: 7, frame: 'Steel' },
  pictures: [{ src: '/pictures/7.jpg', alt: '', width: 960, height: 720 }],
  videoAddress: '/media/tour.mp4',
  location: {
    city: 'Eastmere',
    country: 'AT',
    coordinates: { latitude: 44.12, longitude: -30.21 },
  },
  quantity: 2,
  rating: 4,
  reviews: 1,
  bids: 1,
  endsAt: '2026-03-09T00:00:00.000Z',
  sponsored: true,
  publishedAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toListing, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toListing(theirs)).toEqual({ ...ours, views: 0, favorites: 0 });
  });

  it('copes with a word it never heard', () => {
    expect(toListing({ ...theirs, STATUS: 'brand-new' }).status).toBe('draft');
  });
});

describe(createDealerFeedListingSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(items.filter(({ id }) => !id.startsWith('dealer-feed:'))).toEqual(
      [],
    );
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'dealer-feed:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['create', 'change', 'remove']);
    await expect(
      source.create({
        status: 'review',
        type: 'item',
        title: 'Comet 3',
        description:
          'In very good condition and used with care. Everything shown is included.',
        price: { amount: 129.5, currency: 'EUR' },
        previousPrice: { amount: 129.5, currency: 'EUR' },
        per: 'hour',
        saleMode: 'offers',
        sellerId: 'dealer-feed:7',
        categoryId: 'demo:7',
        attributes: { gears: 7, frame: 'Steel' },
        pictures: [
          { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
        ],
        videoAddress: '/media/tour.mp4',
        location: {
          city: 'Eastmere',
          country: 'AT',
          coordinates: { latitude: 44.12, longitude: -30.21 },
        },
        quantity: 2,
        endsAt: '2026-03-09T00:00:00.000Z',
      }),
    ).rejects.toMatchObject({ status: 405 });
  });
});

function setup() {
  const harbour = mergeConfiguration({
    market: 'harbour',
    catalog: {
      bicycle: {
        label: 'Bicycle',
        attributes: [
          { name: 'gears', label: 'Gears', type: 'number', required: true },
        ],
      },
    },
  });
  return createDealerFeedListingSource(
    harbour,
    createDealerFeedConnection({ now: fixedClock().now }),
  );
}
