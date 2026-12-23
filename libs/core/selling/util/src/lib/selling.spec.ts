import { arrangeSteps } from './checkout-steps';
import { feeFor, hiddenFees } from './fees';
import { problemsWithListing } from './listing-limits';
import { endOf, waysFor } from './ways-to-sell';

const WAYS = ['fixed-price', 'offers', 'auction'];

describe(waysFor, () => {
  it('leaves everything open until a market says something', () => {
    expect(waysFor({}, WAYS)).toEqual(WAYS);
  });

  it('knows which kinds can be sold how', () => {
    const rules = {
      ways: { 'fixed-price': {}, auction: { kinds: ['painting'] } },
    };

    expect(waysFor(rules, WAYS, 'painting')).toEqual([
      'fixed-price',
      'auction',
    ]);
    expect(waysFor(rules, WAYS, 'chair')).toEqual(['fixed-price']);
  });
});

describe(endOf, () => {
  it('ends an auction after its days, and nothing else', () => {
    const start = new Date('2026-07-01T10:00:00Z');
    const rules = { ways: { auction: { days: 7 }, offers: {} } };

    expect(endOf(rules, 'auction', start)?.toISOString()).toBe(
      '2026-07-08T10:00:00.000Z',
    );
    expect(endOf(rules, 'offers', start)).toBeUndefined();
  });
});

describe(feeFor, () => {
  const rules = {
    fees: [
      { name: 'Expensive shoes', kinds: ['shoe'], from: 500, percent: 5 },
      { name: 'Auctions', ways: ['auction'], percent: 10, most: 40 },
      { name: 'Usual', percent: 8, fixed: 0.35, least: 1 },
    ],
  };

  it('takes the first rule that fits', () => {
    expect(feeFor(rules, { price: 600, kind: 'shoe' })?.amount).toBe(30);
    expect(feeFor(rules, { price: 499, kind: 'shoe' })?.amount).toBe(40.27);
    expect(feeFor(rules, { price: 900, way: 'auction' })?.amount).toBe(40);
  });

  it('never takes more than there is, and gives the seller the rest', () => {
    expect(feeFor(rules, { price: 5 })).toMatchObject({ amount: 1, rest: 4 });
    expect(feeFor(rules, { price: 0.5 })).toMatchObject({
      amount: 0.5,
      rest: 0,
    });
  });

  it('is free without a rule', () => {
    expect(feeFor({}, { price: 100 })).toBeUndefined();
  });
});

describe(hiddenFees, () => {
  it('finds rules nothing ever gets to', () => {
    const shoes = { name: 'Shoes', kinds: ['shoe'], percent: 5 };
    const usual = { name: 'Usual', percent: 8 };

    expect(hiddenFees({ fees: [shoes, usual] })).toEqual([]);
    expect(hiddenFees({ fees: [usual, shoes] })).toEqual([shoes]);
  });
});

describe(problemsWithListing, () => {
  const rules = {
    ways: { 'fixed-price': {}, contact: {} },
    limits: { lowestPrice: 5, highestPrice: 100, fewestPictures: 2 },
  };

  it('says everything at once', () => {
    expect(
      problemsWithListing(rules, {
        saleMode: 'auction',
        price: { amount: 1 },
        pictures: ['one'],
      }).map(({ field }) => field),
    ).toEqual(['saleMode', 'price', 'pictures']);
  });

  it('asks nobody for a price who wants to be asked for it', () => {
    expect(
      problemsWithListing(rules, { saleMode: 'contact', price: { amount: 0 } }),
    ).toEqual([]);
  });
});

describe(arrangeSteps, () => {
  const field = (name: string, required = false) => ({ name, required });
  const known = [
    { name: 'You', schema: { fields: [field('eMail', true), field('phone')] } },
    { name: 'Payment', schema: { fields: [field('pay', true)] } },
  ];

  it('leaves the steps of the app alone until a market wants others', () => {
    expect(arrangeSteps({}, known)).toBe(known);
  });

  it('asks in the order of the market, and never without what it takes to buy', () => {
    const steps = [
      { name: 'Everything', asks: [{ name: 'phone', required: true }] },
      { name: 'Empty', asks: [] },
    ];

    expect(arrangeSteps({ steps }, known, ['eMail', 'pay'])).toEqual([
      {
        name: 'Everything',
        schema: {
          fields: [
            field('phone', true),
            field('eMail', true),
            field('pay', true),
          ],
        },
      },
    ]);
  });
});
