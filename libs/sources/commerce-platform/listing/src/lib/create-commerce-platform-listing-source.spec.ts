import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createCommercePlatformConnection } from '@marketplace/sources/commerce-platform/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createCommercePlatformListingSource } from './create-commerce-platform-listing-source';
import { fromListing, toListing } from './to-listing';

const theirs = {
  id: '7',
  status: 'PENDING',
  product_type: 'item',
  name: 'Comet 3',
  body: 'In very good condition and used with care. Everything shown is included.',
  unit_price: { amount_cents: 12950, currency_code: 'EUR' },
  compare_at_price: { amount_cents: 12950, currency_code: 'EUR' },
  price_unit: 'HOUR',
  channel: 'OFFERS',
  vendor_id: 'demo:7',
  vendor_name: 'A name',
  category_id: '7',
  category_name: 'A name',
  specs: [
    { key: 'gears', value: '7' },
    { key: 'frame', value: '"Steel"' },
  ],
  images: [
    {
      url: '/pictures/7.jpg',
      alt_text: 'From the front',
      dimensions: [960, 720],
    },
  ],
  video_address: '/media/tour.mp4',
  location: {
    city: 'Eastmere',
    country: 'AT',
    coordinates: { lat: 44.12, lng: -30.21 },
  },
  stock: 2,
  review_score: 4,
  review_count: 1,
  ends_at: '2026-03-09T00:00:00.000Z',
  published_at: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'commerce-platform:7',
  status: 'review',
  type: 'item',
  title: 'Comet 3',
  description:
    'In very good condition and used with care. Everything shown is included.',
  price: { amount: 129.5, currency: 'EUR' },
  previousPrice: { amount: 129.5, currency: 'EUR' },
  per: 'hour',
  saleMode: 'offers',
  sellerId: 'demo:7',
  sellerName: 'A name',
  categoryId: 'commerce-platform:7',
  categoryName: 'A name',
  attributes: { gears: 7, frame: 'Steel' },
  pictures: [
    { src: '/pictures/7.jpg', alt: 'From the front', width: 960, height: 720 },
  ],
  videoAddress: '/media/tour.mp4',
  location: {
    city: 'Eastmere',
    country: 'AT',
    coordinates: { latitude: 44.12, longitude: -30.21 },
  },
  quantity: 2,
  rating: 4,
  reviews: 1,
  endsAt: '2026-03-09T00:00:00.000Z',
  publishedAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toListing, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toListing(theirs)).toEqual({
      ...ours,
      views: 0,
      favorites: 0,
      bids: 0,
      sponsored: false,
    });
  });

  it('copes with a word it never heard', () => {
    expect(toListing({ ...theirs, status: 'brand-new' }).status).toBe('draft');
  });
});

describe(fromListing, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromListing(ours)).toEqual({
      status: 'PENDING',
      product_type: 'item',
      name: 'Comet 3',
      body: 'In very good condition and used with care. Everything shown is included.',
      unit_price: { amount_cents: 12950, currency_code: 'EUR' },
      compare_at_price: { amount_cents: 12950, currency_code: 'EUR' },
      price_unit: 'HOUR',
      channel: 'OFFERS',
      vendor_id: 'demo:7',
      category_id: '7',
      specs: [
        { key: 'gears', value: '7' },
        { key: 'frame', value: '"Steel"' },
      ],
      images: [
        {
          url: '/pictures/7.jpg',
          alt_text: 'From the front',
          dimensions: [960, 720],
        },
      ],
      video_address: '/media/tour.mp4',
      location: {
        city: 'Eastmere',
        country: 'AT',
        coordinates: { lat: 44.12, lng: -30.21 },
      },
      stock: 2,
      ends_at: '2026-03-09T00:00:00.000Z',
    });
  });
});

describe(createCommercePlatformListingSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(
      items.filter(({ id }) => !id.startsWith('commerce-platform:')),
    ).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'commerce-platform:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('makes one that can be found afterwards', async () => {
    const source = setup();

    const made = await source.create({
      status: 'review',
      type: 'item',
      title: 'Comet 3',
      description:
        'In very good condition and used with care. Everything shown is included.',
      price: { amount: 129.5, currency: 'EUR' },
      previousPrice: { amount: 129.5, currency: 'EUR' },
      per: 'hour',
      saleMode: 'offers',
      sellerId: 'demo:7',
      categoryId: 'commerce-platform:7',
      attributes: { gears: 7, frame: 'Steel' },
      pictures: [
        {
          src: '/pictures/7.jpg',
          alt: 'From the front',
          width: 960,
          height: 720,
        },
      ],
      videoAddress: '/media/tour.mp4',
      location: {
        city: 'Eastmere',
        country: 'AT',
        coordinates: { latitude: 44.12, longitude: -30.21 },
      },
      quantity: 2,
      endsAt: '2026-03-09T00:00:00.000Z',
    });

    expect(made.id).toMatch(/^commerce-platform:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { publishedAt } = await source.create({
      status: 'review',
      type: 'item',
      title: 'Comet 3',
      description:
        'In very good condition and used with care. Everything shown is included.',
      price: { amount: 129.5, currency: 'EUR' },
      previousPrice: { amount: 129.5, currency: 'EUR' },
      per: 'hour',
      saleMode: 'offers',
      sellerId: 'demo:7',
      categoryId: 'commerce-platform:7',
      attributes: { gears: 7, frame: 'Steel' },
      pictures: [
        {
          src: '/pictures/7.jpg',
          alt: 'From the front',
          width: 960,
          height: 720,
        },
      ],
      videoAddress: '/media/tour.mp4',
      location: {
        city: 'Eastmere',
        country: 'AT',
        coordinates: { latitude: 44.12, longitude: -30.21 },
      },
      quantity: 2,
      endsAt: '2026-03-09T00:00:00.000Z',
    });

    expect(publishedAt).toBe('2026-03-12T12:00:00.000Z');
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { type: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, type: 'Something else' },
    ]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create({
      status: 'review',
      type: 'item',
      title: 'Comet 3',
      description:
        'In very good condition and used with care. Everything shown is included.',
      price: { amount: 129.5, currency: 'EUR' },
      previousPrice: { amount: 129.5, currency: 'EUR' },
      per: 'hour',
      saleMode: 'offers',
      sellerId: 'demo:7',
      categoryId: 'commerce-platform:7',
      attributes: { gears: 7, frame: 'Steel' },
      pictures: [
        {
          src: '/pictures/7.jpg',
          alt: 'From the front',
          width: 960,
          height: 720,
        },
      ],
      videoAddress: '/media/tour.mp4',
      location: {
        city: 'Eastmere',
        country: 'AT',
        coordinates: { latitude: 44.12, longitude: -30.21 },
      },
      quantity: 2,
      endsAt: '2026-03-09T00:00:00.000Z',
    });

    await expect(
      source.change(id, { status: 'reserved' }),
    ).rejects.toMatchObject({ status: 409 });
  });
});

function setup(now = fixedClock().now) {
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
  return createCommercePlatformListingSource(
    harbour,
    createCommercePlatformConnection({ now }),
  );
}
