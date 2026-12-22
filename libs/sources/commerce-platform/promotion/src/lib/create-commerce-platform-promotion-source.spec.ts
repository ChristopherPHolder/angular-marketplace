import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createCommercePlatformConnection } from '@marketplace/sources/commerce-platform/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createCommercePlatformPromotionSource } from './create-commerce-platform-promotion-source';
import { fromPromotion, toPromotion } from './to-promotion';

const theirs = {
  id: '7',
  status: 'PLANNED',
  title: 'Welcome present',
  vendor_id: 'demo:7',
  vendor_name: 'A name',
  code: 'WELCOME10',
  type: 'AMOUNT',
  percent_off: 20,
  amount_off: { amount_cents: 12950, currency_code: 'EUR' },
  minimum_purchase: { amount_cents: 12950, currency_code: 'EUR' },
  terms: 'Once per person. Not together with other codes.',
  usage_count: 1,
  usage_limit: 401,
  starts_at: '2026-03-09T00:00:00.000Z',
  ends_at: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'commerce-platform:7',
  status: 'planned',
  name: 'Welcome present',
  sellerId: 'demo:7',
  sellerName: 'A name',
  code: 'WELCOME10',
  kind: 'amount',
  percentage: 20,
  amount: { amount: 129.5, currency: 'EUR' },
  minimum: { amount: 129.5, currency: 'EUR' },
  terms: 'Once per person. Not together with other codes.',
  used: 1,
  limit: 401,
  startsAt: '2026-03-09T00:00:00.000Z',
  endsAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toPromotion, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toPromotion(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toPromotion({ ...theirs, status: 'brand-new' }).status).toBe(
      'draft',
    );
  });
});

describe(fromPromotion, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromPromotion(ours)).toEqual({
      status: 'PLANNED',
      title: 'Welcome present',
      vendor_id: 'demo:7',
      code: 'WELCOME10',
      type: 'AMOUNT',
      percent_off: 20,
      amount_off: { amount_cents: 12950, currency_code: 'EUR' },
      minimum_purchase: { amount_cents: 12950, currency_code: 'EUR' },
      terms: 'Once per person. Not together with other codes.',
      usage_limit: 401,
      starts_at: '2026-03-09T00:00:00.000Z',
      ends_at: '2026-03-09T00:00:00.000Z',
    });
  });
});

describe(createCommercePlatformPromotionSource, () => {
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
      status: 'planned',
      name: 'Welcome present',
      sellerId: 'demo:7',
      code: 'WELCOME10',
      kind: 'amount',
      percentage: 20,
      amount: { amount: 129.5, currency: 'EUR' },
      minimum: { amount: 129.5, currency: 'EUR' },
      terms: 'Once per person. Not together with other codes.',
      limit: 401,
      startsAt: '2026-03-09T00:00:00.000Z',
      endsAt: '2026-03-09T00:00:00.000Z',
    });

    expect(made.id).toMatch(/^commerce-platform:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { name: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, name: 'Something else' },
    ]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create({
      status: 'planned',
      name: 'Welcome present',
      sellerId: 'demo:7',
      code: 'WELCOME10',
      kind: 'amount',
      percentage: 20,
      amount: { amount: 129.5, currency: 'EUR' },
      minimum: { amount: 129.5, currency: 'EUR' },
      terms: 'Once per person. Not together with other codes.',
      limit: 401,
      startsAt: '2026-03-09T00:00:00.000Z',
      endsAt: '2026-03-09T00:00:00.000Z',
    });

    await expect(source.change(id, { status: 'draft' })).rejects.toMatchObject({
      status: 409,
    });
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
  return createCommercePlatformPromotionSource(
    harbour,
    createCommercePlatformConnection({ now: fixedClock().now }),
  );
}
