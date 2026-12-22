import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createPaymentProviderConnection } from '@marketplace/sources/payment-provider/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createPaymentProviderClaimSource } from './create-payment-provider-claim-source';
import { fromClaim, toClaim } from './to-claim';

const theirs = {
  id: '7',
  status: 'needs_response',
  subject: 'It never arrived',
  description: 'The parcel was open and one part was gone.',
  reason: 'product_unacceptable',
  requested_outcome: 'partial_refund',
  order_ref: 'demo:7',
  order_number: 'A name',
  customer_id: 'demo:7',
  customer_name: 'A name',
  amount: { value: 12950, currency: 'eur' },
  evidence_files: ['/pictures/7.jpg'],
  resolution: 'The buyer gets the money back.',
  created: 1773014400,
  evidence_due_by: 1773014400,
} as const;
const ours = {
  id: 'payment-provider:7',
  status: 'waiting-for-seller',
  subject: 'It never arrived',
  description: 'The parcel was open and one part was gone.',
  reason: 'not-as-described',
  wish: 'partial-refund',
  orderId: 'demo:7',
  orderName: 'A name',
  openedById: 'demo:7',
  openedByName: 'A name',
  amount: { amount: 129.5, currency: 'EUR' },
  evidence: [{ src: '/pictures/7.jpg', alt: '', width: 960, height: 720 }],
  decision: 'The buyer gets the money back.',
  openedAt: '2026-03-09T00:00:00.000Z',
  answerBy: '2026-03-09T00:00:00.000Z',
} as const;

describe(toClaim, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toClaim(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toClaim({ ...theirs, status: 'brand-new' }).status).toBe('open');
  });
});

describe(fromClaim, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromClaim(ours)).toEqual({
      status: 'needs_response',
      subject: 'It never arrived',
      description: 'The parcel was open and one part was gone.',
      reason: 'product_unacceptable',
      requested_outcome: 'partial_refund',
      order_ref: 'demo:7',
      customer_id: 'demo:7',
      amount: { value: 12950, currency: 'eur' },
      evidence_files: ['/pictures/7.jpg'],
      resolution: 'The buyer gets the money back.',
      evidence_due_by: 1773014400,
    });
  });
});

describe(createPaymentProviderClaimSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(
      items.filter(({ id }) => !id.startsWith('payment-provider:')),
    ).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'payment-provider:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { subject: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, subject: 'Something else' },
    ]);
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['create', 'remove']);
    await expect(
      source.create({
        status: 'waiting-for-seller',
        subject: 'It never arrived',
        description: 'The parcel was open and one part was gone.',
        reason: 'not-as-described',
        wish: 'partial-refund',
        orderId: 'demo:7',
        openedById: 'demo:7',
        amount: { amount: 129.5, currency: 'EUR' },
        evidence: [
          { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
        ],
        decision: 'The buyer gets the money back.',
        answerBy: '2026-03-09T00:00:00.000Z',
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
  return createPaymentProviderClaimSource(
    harbour,
    createPaymentProviderConnection({ now: fixedClock().now }),
  );
}
