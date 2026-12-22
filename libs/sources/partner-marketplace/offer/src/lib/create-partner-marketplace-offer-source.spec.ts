import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createPartnerMarketplaceConnection } from '@marketplace/sources/partner-marketplace/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createPartnerMarketplaceOfferSource } from './create-partner-marketplace-offer-source';
import { fromOffer, toOffer } from './to-offer';

const theirs = {
  id: '7',
  status: 'counterOffer',
  adId: '7',
  adHeadline: 'A name',
  bidderRef: 'demo:7',
  bidderName: 'A name',
  shopId: '7',
  shopName: 'A name',
  price: { amount: '129.50', currency: 'EUR' },
  askingPrice: { amount: '129.50', currency: 'EUR' },
  counterPrice: { amount: '129.50', currency: 'EUR' },
  note: 'I can pick it up tomorrow.',
  placedAt: 1773014400000,
  openUntil: 1773014400000,
} as const;
const ours = {
  id: 'partner-marketplace:7',
  status: 'countered',
  listingId: 'partner-marketplace:7',
  listingName: 'A name',
  buyerId: 'demo:7',
  buyerName: 'A name',
  sellerId: 'partner-marketplace:7',
  sellerName: 'A name',
  amount: { amount: 129.5, currency: 'EUR' },
  askingPrice: { amount: 129.5, currency: 'EUR' },
  counterAmount: { amount: 129.5, currency: 'EUR' },
  message: 'I can pick it up tomorrow.',
  madeAt: '2026-03-09T00:00:00.000Z',
  expiresAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toOffer, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toOffer(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toOffer({ ...theirs, status: 'brand-new' }).status).toBe('open');
  });
});

describe(fromOffer, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromOffer(ours)).toEqual({
      status: 'counterOffer',
      adId: '7',
      bidderRef: 'demo:7',
      shopId: '7',
      price: { amount: '129.50', currency: 'EUR' },
      counterPrice: { amount: '129.50', currency: 'EUR' },
      note: 'I can pick it up tomorrow.',
      openUntil: 1773014400000,
    });
  });
});

describe(createPartnerMarketplaceOfferSource, () => {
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

  it('makes one that can be found afterwards', async () => {
    const source = setup();

    const made = await source.create({
      status: 'countered',
      listingId: 'partner-marketplace:7',
      buyerId: 'demo:7',
      sellerId: 'partner-marketplace:7',
      amount: { amount: 129.5, currency: 'EUR' },
      counterAmount: { amount: 129.5, currency: 'EUR' },
      message: 'I can pick it up tomorrow.',
      expiresAt: '2026-03-09T00:00:00.000Z',
    });

    expect(made.id).toMatch(/^partner-marketplace:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { madeAt } = await source.create({
      status: 'countered',
      listingId: 'partner-marketplace:7',
      buyerId: 'demo:7',
      sellerId: 'partner-marketplace:7',
      amount: { amount: 129.5, currency: 'EUR' },
      counterAmount: { amount: 129.5, currency: 'EUR' },
      message: 'I can pick it up tomorrow.',
      expiresAt: '2026-03-09T00:00:00.000Z',
    });

    expect(madeAt).toBe('2026-03-12T12:00:00.000Z');
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { message: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, message: 'Something else' },
    ]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create({
      status: 'countered',
      listingId: 'partner-marketplace:7',
      buyerId: 'demo:7',
      sellerId: 'partner-marketplace:7',
      amount: { amount: 129.5, currency: 'EUR' },
      counterAmount: { amount: 129.5, currency: 'EUR' },
      message: 'I can pick it up tomorrow.',
      expiresAt: '2026-03-09T00:00:00.000Z',
    });

    await expect(source.change(id, { status: 'open' })).rejects.toMatchObject({
      status: 409,
    });
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['remove']);
    await expect(source.remove('partner-marketplace:1')).rejects.toMatchObject({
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
  return createPartnerMarketplaceOfferSource(
    harbour,
    createPartnerMarketplaceConnection({ now }),
  );
}
