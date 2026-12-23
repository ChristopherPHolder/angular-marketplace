import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { ClaimDraft } from '@marketplace/entities/claim/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoClaimSource } from './create-demo-claim-source';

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
const draft: ClaimDraft = {
  subject: 'It sinks',
  description: 'Slowly.',
  reason: 'not-as-described',
  wish: 'refund',
  orderId: 'demo:4',
  openedById: 'demo:1',
  amount: { amount: 30, currency: 'EUR' },
  evidence: [],
  answerBy: '2026-03-14T12:00:00Z',
};

describe(createDemoClaimSource, () => {
  it('has claims from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.orderName, item.openedByName]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({ status: 'open', openedByName: 'Ada Field' });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoClaimSource(harbour, connection);
    const elsewhere = createDemoClaimSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { subject: 'It sinks again' });

    expect(await here.find([id])).toMatchObject([
      { subject: 'It sinks again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(
      source.change(id, { status: 'escalated' }),
    ).rejects.toMatchObject({ status: 409 });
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
  return createDemoClaimSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
