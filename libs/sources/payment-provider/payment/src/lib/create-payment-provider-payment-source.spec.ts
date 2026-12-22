import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createPaymentProviderConnection } from '@marketplace/sources/payment-provider/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createPaymentProviderPaymentSource } from './create-payment-provider-payment-source';
import { fromPayment, toPayment } from './to-payment';

const theirs = {
  id: '7',
  status: 'requires_capture',
  reference: 'P-88120',
  order_ref: 'demo:7',
  order_number: 'A name',
  customer_id: 'demo:7',
  customer_name: 'A name',
  purpose: 'deposit',
  amount: { value: 12950, currency: 'eur' },
  amount_refunded: { value: 12950, currency: 'eur' },
  method_type: 'bank_debit',
  method_details: 'Card ending in 4242',
  risk_score: 20,
  created: 1773014400,
  available_on: 1773014400,
} as const;
const ours = {
  id: 'payment-provider:7',
  status: 'authorized',
  reference: 'P-88120',
  orderId: 'demo:7',
  orderName: 'A name',
  payerId: 'demo:7',
  payerName: 'A name',
  purpose: 'deposit',
  amount: { amount: 129.5, currency: 'EUR' },
  refunded: { amount: 129.5, currency: 'EUR' },
  method: 'bank-transfer',
  methodText: 'Card ending in 4242',
  risk: 20,
  createdAt: '2026-03-09T00:00:00.000Z',
  settledAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toPayment, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toPayment(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toPayment({ ...theirs, status: 'brand-new' }).status).toBe(
      'pending',
    );
  });
});

describe(fromPayment, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromPayment(ours)).toEqual({
      status: 'requires_capture',
      order_ref: 'demo:7',
      customer_id: 'demo:7',
      purpose: 'deposit',
      amount: { value: 12950, currency: 'eur' },
      method_type: 'bank_debit',
      method_details: 'Card ending in 4242',
    });
  });
});

describe(createPaymentProviderPaymentSource, () => {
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

  it('makes one that can be found afterwards', async () => {
    const source = setup();

    const made = await source.create({
      status: 'authorized',
      orderId: 'demo:7',
      payerId: 'demo:7',
      purpose: 'deposit',
      amount: { amount: 129.5, currency: 'EUR' },
      method: 'bank-transfer',
      methodText: 'Card ending in 4242',
    });

    expect(made.id).toMatch(/^payment-provider:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { createdAt } = await source.create({
      status: 'authorized',
      orderId: 'demo:7',
      payerId: 'demo:7',
      purpose: 'deposit',
      amount: { amount: 129.5, currency: 'EUR' },
      method: 'bank-transfer',
      methodText: 'Card ending in 4242',
    });

    expect(createdAt).toBe('2026-03-12T12:00:00.000Z');
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { methodText: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, methodText: 'Something else' },
    ]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create({
      status: 'authorized',
      orderId: 'demo:7',
      payerId: 'demo:7',
      purpose: 'deposit',
      amount: { amount: 129.5, currency: 'EUR' },
      method: 'bank-transfer',
      methodText: 'Card ending in 4242',
    });

    await expect(
      source.change(id, { status: 'pending' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['remove']);
    await expect(source.remove('payment-provider:1')).rejects.toMatchObject({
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
  return createPaymentProviderPaymentSource(
    harbour,
    createPaymentProviderConnection({ now }),
  );
}
