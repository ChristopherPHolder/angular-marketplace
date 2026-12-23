import { Order } from '@marketplace/entities/order/model';
import { handoverPaper, transferPaper } from './handover-paper';
import { HANDOVER_POINTS } from './handover-points';
import {
  EMPTY_HANDOVER,
  PointResult,
  handoverProgress,
  missingForHandover,
  readHandoverRecords,
} from './handover-record';

const PRICE = { amount: 100, currency: 'EUR' };

/** Only what matters here; the rest is any order. */
const orderWith = (changes: Partial<Order>): Order => ({
  id: 'demo:1',
  status: 'delivered',
  number: '1024',
  buyerId: 'demo:1',
  buyerName: 'Ada Buyer',
  sellerId: 'demo:2',
  sellerName: 'Milo Hart',
  lines: [
    {
      listingId: 'demo:3',
      listingName: 'Oak table',
      quantity: 1,
      price: PRICE,
    },
  ],
  subtotal: PRICE,
  delivery: PRICE,
  tax: PRICE,
  total: PRICE,
  addressId: 'demo:1',
  addressName: 'Home',
  deliveryMode: 'parcel',
  placedAt: '2026-12-01T09:00:00Z',
  ...changes,
});

const allPoints = (result: PointResult) =>
  Object.fromEntries(
    HANDOVER_POINTS.flatMap(({ points }) =>
      points.map(({ id }) => [id, result]),
    ),
  );

describe(missingForHandover, () => {
  it('asks for the points, then for both signatures', () => {
    const looked = { ...EMPTY_HANDOVER, results: allPoints('fine') };

    expect(missingForHandover(EMPTY_HANDOVER)).toBe(
      'Look at every point first',
    );
    expect(missingForHandover(looked)).toBe('The seller still has to sign');
    expect(missingForHandover({ ...looked, sellerSigned: 'data:' })).toBe(
      'You still have to sign',
    );
    expect(
      missingForHandover({
        ...looked,
        sellerSigned: 'data:',
        buyerSigned: 'data:',
      }),
    ).toBeUndefined();
  });

  it('wants words for what is wrong', () => {
    const results = { ...allPoints('fine'), keys: 'wrong' as const };

    expect(missingForHandover({ ...EMPTY_HANDOVER, results })).toBe(
      'Write down what isn’t the way it should be',
    );
  });
});

describe(handoverProgress, () => {
  it('counts what somebody looked at, also what there isn’t', () => {
    expect(
      handoverProgress({ results: { keys: 'none', works: 'wrong' } }),
    ).toEqual({ checked: 2, count: 8, wrong: ['It works as it should'] });
  });
});

describe(readHandoverRecords, () => {
  it('fills in what an older version didn’t know', () => {
    expect(
      readHandoverRecords({ 'demo:1': { sellerSigned: 'data:' } }),
    ).toEqual({ 'demo:1': { ...EMPTY_HANDOVER, sellerSigned: 'data:' } });
    expect(readHandoverRecords('broken')).toEqual({});
  });
});

describe('the papers', () => {
  const order = orderWith({ number: '1024', sellerName: 'Milo Hart' });

  it('writes down what was measured and what was broken', () => {
    const paper = handoverPaper(
      order,
      {
        ...EMPTY_HANDOVER,
        readings: [{ label: 'Mileage', value: '42 180' }],
        damage: [{ words: 'Scratch on the left door', pictures: [] }],
      },
      '2026-12-22',
    );

    expect(paper).toMatchObject({
      number: '1024',
      readings: [{ label: 'Mileage', value: '42 180' }],
      damage: ['Scratch on the left door'],
    });
  });

  it('names the new owner', () => {
    const paper = transferPaper(
      order,
      { name: 'Ada Buyer', address: 'Quay 3', day: '2026-12-22' },
      (text, params = {}) =>
        text.replace(/\{(\w+)\}/g, (_, name: string) => params[name]),
    );

    expect(paper.clauses[0].text).toContain('Milo Hart gives');
    expect(paper.customer).toEqual({ name: 'Ada Buyer', address: ['Quay 3'] });
    expect(paper.facts).toBeUndefined();
  });
});
