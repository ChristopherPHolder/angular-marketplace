import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createShippingProviderConnection } from '@marketplace/sources/shipping-provider/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createShippingProviderQuoteSource } from './create-shipping-provider-quote-source';
import { fromQuote, toQuote } from './to-quote';

const theirs = {
  id: '7',
  Status: 'Offered',
  ServiceName: 'Loan over 36 months',
  CarrierName: 'Fairlane Finance',
  ServiceType: 'Insurance',
  CustomerRef: 'demo:7',
  CustomerText: 'A name',
  GoodsRef: 'demo:7',
  GoodsText: 'A name',
  Price: { amount: '129.50', currency: 'EUR' },
  MonthlyPrice: { amount: '129.50', currency: 'EUR' },
  InterestRate: 20,
  TermMonths: 7,
  Extras: ['Pickup', 'Insurance'],
  Terms: 'Subject to a short check.',
  CalculatedAt: '2026-03-09T00:00:00.000Z',
  ExpiresAt: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'shipping-provider:7',
  status: 'offered',
  title: 'Loan over 36 months',
  provider: 'Fairlane Finance',
  kind: 'insurance',
  customerId: 'demo:7',
  customerName: 'A name',
  listingId: 'demo:7',
  listingName: 'A name',
  total: { amount: 129.5, currency: 'EUR' },
  monthly: { amount: 129.5, currency: 'EUR' },
  interest: 20,
  months: 7,
  includes: ['Pickup', 'Insurance'],
  conditions: 'Subject to a short check.',
  createdAt: '2026-03-09T00:00:00.000Z',
  validUntil: '2026-03-09T00:00:00.000Z',
} as const;

describe(toQuote, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toQuote(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toQuote({ ...theirs, Status: 'brand-new' }).status).toBe(
      'requested',
    );
  });
});

describe(fromQuote, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromQuote(ours)).toEqual({
      Status: 'Offered',
      ServiceName: 'Loan over 36 months',
      CarrierName: 'Fairlane Finance',
      ServiceType: 'Insurance',
      CustomerRef: 'demo:7',
      GoodsRef: 'demo:7',
      Price: { amount: '129.50', currency: 'EUR' },
      MonthlyPrice: { amount: '129.50', currency: 'EUR' },
      InterestRate: 20,
      TermMonths: 7,
      Extras: ['Pickup', 'Insurance'],
      Terms: 'Subject to a short check.',
      ExpiresAt: '2026-03-09T00:00:00.000Z',
    });
  });
});

describe(createShippingProviderQuoteSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(
      items.filter(({ id }) => !id.startsWith('shipping-provider:')),
    ).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'shipping-provider:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('makes one that can be found afterwards', async () => {
    const source = setup();

    const made = await source.create({
      status: 'offered',
      title: 'Loan over 36 months',
      provider: 'Fairlane Finance',
      kind: 'insurance',
      customerId: 'demo:7',
      listingId: 'demo:7',
      total: { amount: 129.5, currency: 'EUR' },
      monthly: { amount: 129.5, currency: 'EUR' },
      interest: 20,
      months: 7,
      includes: ['Pickup', 'Insurance'],
      conditions: 'Subject to a short check.',
      validUntil: '2026-03-09T00:00:00.000Z',
    });

    expect(made.id).toMatch(/^shipping-provider:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { createdAt } = await source.create({
      status: 'offered',
      title: 'Loan over 36 months',
      provider: 'Fairlane Finance',
      kind: 'insurance',
      customerId: 'demo:7',
      listingId: 'demo:7',
      total: { amount: 129.5, currency: 'EUR' },
      monthly: { amount: 129.5, currency: 'EUR' },
      interest: 20,
      months: 7,
      includes: ['Pickup', 'Insurance'],
      conditions: 'Subject to a short check.',
      validUntil: '2026-03-09T00:00:00.000Z',
    });

    expect(createdAt).toBe('2026-03-12T12:00:00.000Z');
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { title: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, title: 'Something else' },
    ]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create({
      status: 'offered',
      title: 'Loan over 36 months',
      provider: 'Fairlane Finance',
      kind: 'insurance',
      customerId: 'demo:7',
      listingId: 'demo:7',
      total: { amount: 129.5, currency: 'EUR' },
      monthly: { amount: 129.5, currency: 'EUR' },
      interest: 20,
      months: 7,
      includes: ['Pickup', 'Insurance'],
      conditions: 'Subject to a short check.',
      validUntil: '2026-03-09T00:00:00.000Z',
    });

    await expect(
      source.change(id, { status: 'requested' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['remove']);
    await expect(source.remove('shipping-provider:1')).rejects.toMatchObject({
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
  return createShippingProviderQuoteSource(
    harbour,
    createShippingProviderConnection({ now }),
  );
}
