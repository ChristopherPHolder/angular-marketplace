import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createCommercePlatformConnection } from '@marketplace/sources/commerce-platform/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createCommercePlatformOrderSource } from './create-commerce-platform-order-source';
import { fromOrder, toOrder } from './to-order';

const theirs = {
  id: '7',
  fulfillment_status: 'PAID',
  name: 'A-10234',
  customer_id: '7',
  customer_name: 'A name',
  vendor_id: 'demo:7',
  vendor_name: 'A name',
  line_items: [
    {
      product_id: '7',
      title: 'A name',
      quantity: 2,
      unit_price: { amount_cents: 12950, currency_code: 'EUR' },
      image: {
        url: '/pictures/7.jpg',
        alt_text: 'From the front',
        dimensions: [960, 720],
      },
    },
  ],
  subtotal: { amount_cents: 12950, currency_code: 'EUR' },
  shipping: { amount_cents: 12950, currency_code: 'EUR' },
  tax_included: { amount_cents: 12950, currency_code: 'EUR' },
  total: { amount_cents: 12950, currency_code: 'EUR' },
  shipping_address_ref: 'demo:7',
  shipping_address: 'A name',
  fulfillment: 'FREIGHT',
  note: 'Please pack it as a present.',
  created_at: '2026-03-09T00:00:00.000Z',
  estimated_delivery_at: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'commerce-platform:7',
  status: 'paid',
  number: 'A-10234',
  buyerId: 'commerce-platform:7',
  buyerName: 'A name',
  sellerId: 'demo:7',
  sellerName: 'A name',
  lines: [
    {
      listingId: 'commerce-platform:7',
      listingName: 'A name',
      quantity: 2,
      price: { amount: 129.5, currency: 'EUR' },
      picture: {
        src: '/pictures/7.jpg',
        alt: 'From the front',
        width: 960,
        height: 720,
      },
    },
  ],
  subtotal: { amount: 129.5, currency: 'EUR' },
  delivery: { amount: 129.5, currency: 'EUR' },
  tax: { amount: 129.5, currency: 'EUR' },
  total: { amount: 129.5, currency: 'EUR' },
  addressId: 'demo:7',
  addressName: 'A name',
  deliveryMode: 'freight',
  note: 'Please pack it as a present.',
  placedAt: '2026-03-09T00:00:00.000Z',
  expectedAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toOrder, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toOrder(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toOrder({ ...theirs, fulfillment_status: 'brand-new' }).status).toBe(
      'placed',
    );
  });
});

describe(fromOrder, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromOrder(ours)).toEqual({
      fulfillment_status: 'PAID',
      customer_id: '7',
      vendor_id: 'demo:7',
      line_items: [
        {
          product_id: '7',
          title: 'A name',
          quantity: 2,
          unit_price: { amount_cents: 12950, currency_code: 'EUR' },
          image: {
            url: '/pictures/7.jpg',
            alt_text: 'From the front',
            dimensions: [960, 720],
          },
        },
      ],
      shipping_address_ref: 'demo:7',
      fulfillment: 'FREIGHT',
      note: 'Please pack it as a present.',
    });
  });
});

describe(createCommercePlatformOrderSource, () => {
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
      status: 'paid',
      buyerId: 'commerce-platform:7',
      sellerId: 'demo:7',
      lines: [
        {
          listingId: 'commerce-platform:7',
          listingName: 'A name',
          quantity: 2,
          price: { amount: 129.5, currency: 'EUR' },
          picture: {
            src: '/pictures/7.jpg',
            alt: 'From the front',
            width: 960,
            height: 720,
          },
        },
      ],
      addressId: 'demo:7',
      deliveryMode: 'freight',
      note: 'Please pack it as a present.',
    });

    expect(made.id).toMatch(/^commerce-platform:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { placedAt } = await source.create({
      status: 'paid',
      buyerId: 'commerce-platform:7',
      sellerId: 'demo:7',
      lines: [
        {
          listingId: 'commerce-platform:7',
          listingName: 'A name',
          quantity: 2,
          price: { amount: 129.5, currency: 'EUR' },
          picture: {
            src: '/pictures/7.jpg',
            alt: 'From the front',
            width: 960,
            height: 720,
          },
        },
      ],
      addressId: 'demo:7',
      deliveryMode: 'freight',
      note: 'Please pack it as a present.',
    });

    expect(placedAt).toBe('2026-03-12T12:00:00.000Z');
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { note: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, note: 'Something else' },
    ]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create({
      status: 'paid',
      buyerId: 'commerce-platform:7',
      sellerId: 'demo:7',
      lines: [
        {
          listingId: 'commerce-platform:7',
          listingName: 'A name',
          quantity: 2,
          price: { amount: 129.5, currency: 'EUR' },
          picture: {
            src: '/pictures/7.jpg',
            alt: 'From the front',
            width: 960,
            height: 720,
          },
        },
      ],
      addressId: 'demo:7',
      deliveryMode: 'freight',
      note: 'Please pack it as a present.',
    });

    await expect(source.change(id, { status: 'placed' })).rejects.toMatchObject(
      { status: 409 },
    );
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['remove']);
    await expect(source.remove('commerce-platform:1')).rejects.toMatchObject({
      status: 405,
    });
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
  return createCommercePlatformOrderSource(
    harbour,
    createCommercePlatformConnection({ now }),
  );
}
