import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { BankTransactionDraft } from '@marketplace/entities/bank-transaction/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoBankTransactionSource } from './create-demo-bank-transaction-source';

const harbour = mergeConfiguration({
  market: 'harbour',
  name: 'Harbour',
  catalog: {
    bicycle: {
      label: 'Bicycle',
      attributes: [
        { name: 'gears', label: 'Gears', type: 'number', required: true },
        {
          name: 'frame',
          label: 'Frame',
          type: 'single-choice',
          options: ['Steel', 'Aluminium', 'Carbon'],
        },
      ],
    },
  },
});
const draft: BankTransactionDraft = {
  counterparty: 'City Works',
  purpose: 'Water',
  amount: { amount: -40, currency: 'EUR' },
  method: 'transfer',
  account: 'Main account',
  bookedAt: '2026-03-01T10:00:00Z',
};

describe(createDemoBankTransactionSource, () => {
  it('has bank movements from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({ status: 'new' });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoBankTransactionSource(harbour, connection);
    const elsewhere = createDemoBankTransactionSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { counterparty: 'City Works again' });

    expect(await here.find([id])).toMatchObject([
      { counterparty: 'City Works again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });
});

function setup() {
  return createDemoBankTransactionSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
