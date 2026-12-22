import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createPaymentProviderConnection } from '@marketplace/sources/payment-provider/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createPaymentProviderInvoiceSource } from './create-payment-provider-invoice-source';
import { fromInvoice, toInvoice } from './to-invoice';

const theirs = {
  id: '7',
  status: 'open',
  number: 'INV-3001',
  order_ref: 'demo:7',
  order_number: 'A name',
  issued_by: 'Fennel & Finch',
  billed_to: 'Ada Field',
  type: 'fees',
  lines: [
    {
      description: 'Item as ordered',
      quantity: 2,
      unit_amount: { value: 12950, currency: 'eur' },
    },
  ],
  subtotal: { value: 12950, currency: 'eur' },
  tax: { value: 12950, currency: 'eur' },
  total: { value: 12950, currency: 'eur' },
  tax_percent: 20,
  created: 1773014400,
  due_date: 1773014400,
  paid_at: 1773014400,
} as const;
const ours = {
  id: 'payment-provider:7',
  status: 'open',
  number: 'INV-3001',
  orderId: 'demo:7',
  orderName: 'A name',
  issuer: 'Fennel & Finch',
  recipient: 'Ada Field',
  kind: 'fees',
  lines: [
    {
      text: 'Item as ordered',
      quantity: 2,
      price: { amount: 129.5, currency: 'EUR' },
    },
  ],
  net: { amount: 129.5, currency: 'EUR' },
  tax: { amount: 129.5, currency: 'EUR' },
  total: { amount: 129.5, currency: 'EUR' },
  taxRate: 20,
  issuedAt: '2026-03-09T00:00:00.000Z',
  dueAt: '2026-03-09T00:00:00.000Z',
  paidAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toInvoice, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toInvoice(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toInvoice({ ...theirs, status: 'brand-new' }).status).toBe('draft');
  });
});

describe(fromInvoice, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromInvoice(ours)).toEqual({
      status: 'open',
      order_ref: 'demo:7',
      issued_by: 'Fennel & Finch',
      billed_to: 'Ada Field',
      type: 'fees',
      lines: [
        {
          description: 'Item as ordered',
          quantity: 2,
          unit_amount: { value: 12950, currency: 'eur' },
        },
      ],
      tax_percent: 20,
      due_date: 1773014400,
      paid_at: 1773014400,
    });
  });
});

describe(createPaymentProviderInvoiceSource, () => {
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
      status: 'open',
      orderId: 'demo:7',
      issuer: 'Fennel & Finch',
      recipient: 'Ada Field',
      kind: 'fees',
      lines: [
        {
          text: 'Item as ordered',
          quantity: 2,
          price: { amount: 129.5, currency: 'EUR' },
        },
      ],
      taxRate: 20,
      dueAt: '2026-03-09T00:00:00.000Z',
      paidAt: '2026-03-09T00:00:00.000Z',
    });

    expect(made.id).toMatch(/^payment-provider:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { issuedAt } = await source.create({
      status: 'open',
      orderId: 'demo:7',
      issuer: 'Fennel & Finch',
      recipient: 'Ada Field',
      kind: 'fees',
      lines: [
        {
          text: 'Item as ordered',
          quantity: 2,
          price: { amount: 129.5, currency: 'EUR' },
        },
      ],
      taxRate: 20,
      dueAt: '2026-03-09T00:00:00.000Z',
      paidAt: '2026-03-09T00:00:00.000Z',
    });

    expect(issuedAt).toBe('2026-03-12T12:00:00.000Z');
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { issuer: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, issuer: 'Something else' },
    ]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create({
      status: 'open',
      orderId: 'demo:7',
      issuer: 'Fennel & Finch',
      recipient: 'Ada Field',
      kind: 'fees',
      lines: [
        {
          text: 'Item as ordered',
          quantity: 2,
          price: { amount: 129.5, currency: 'EUR' },
        },
      ],
      taxRate: 20,
      dueAt: '2026-03-09T00:00:00.000Z',
      paidAt: '2026-03-09T00:00:00.000Z',
    });

    await expect(source.change(id, { status: 'draft' })).rejects.toMatchObject({
      status: 409,
    });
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
  return createPaymentProviderInvoiceSource(
    harbour,
    createPaymentProviderConnection({ now }),
  );
}
