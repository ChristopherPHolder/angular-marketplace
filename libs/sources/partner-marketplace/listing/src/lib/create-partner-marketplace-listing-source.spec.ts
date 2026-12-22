import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createPartnerMarketplaceConnection } from '@marketplace/sources/partner-marketplace/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createPartnerMarketplaceListingSource } from './create-partner-marketplace-listing-source';
import { toListing } from './to-listing';

const theirs = {
  id: '7',
  status: 'checking',
  productType: 'item',
  headline: 'Comet 3',
  text: 'In very good condition and used with care. Everything shown is included.',
  askingPrice: { amount: '129.50', currency: 'EUR' },
  oldPrice: { amount: '129.50', currency: 'EUR' },
  priceUnit: 'hour',
  sellingMode: 'offers',
  shopId: '7',
  shopName: 'A name',
  departmentId: '7',
  departmentName: 'A name',
  details: '{"gears":7,"frame":"Steel"}',
  photos: ['/pictures/7.jpg'],
  videoUrl: '/media/tour.mp4',
  place: {
    town: 'Eastmere',
    countryCode: 'AT',
    position: { lat: 44.12, lng: -30.21 },
  },
  available: 2,
  stars: 4,
  starCount: 1,
  visits: 5,
  watchers: 1,
  bidCount: 1,
  closesAt: 1773014400000,
  promoted: true,
  onlineSince: 1773014400000,
} as const;
const ours = {
  id: 'partner-marketplace:7',
  status: 'review',
  type: 'item',
  title: 'Comet 3',
  description:
    'In very good condition and used with care. Everything shown is included.',
  price: { amount: 129.5, currency: 'EUR' },
  previousPrice: { amount: 129.5, currency: 'EUR' },
  per: 'hour',
  saleMode: 'offers',
  sellerId: 'partner-marketplace:7',
  sellerName: 'A name',
  categoryId: 'partner-marketplace:7',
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
  views: 5,
  favorites: 1,
  bids: 1,
  endsAt: '2026-03-09T00:00:00.000Z',
  sponsored: true,
  publishedAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toListing, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toListing(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toListing({ ...theirs, status: 'brand-new' }).status).toBe('draft');
  });
});

describe(createPartnerMarketplaceListingSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(
      items.filter(({ id }) => !id.startsWith('partner-marketplace:')),
    ).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'partner-marketplace:nothing',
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
        sellerId: 'partner-marketplace:7',
        categoryId: 'partner-marketplace:7',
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
  return createPartnerMarketplaceListingSource(
    harbour,
    createPartnerMarketplaceConnection({ now: fixedClock().now }),
  );
}
