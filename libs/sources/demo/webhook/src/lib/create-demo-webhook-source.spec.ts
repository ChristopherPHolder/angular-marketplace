import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { WebhookDraft } from '@marketplace/entities/webhook/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoWebhookSource } from './create-demo-webhook-source';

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
const draft: WebhookDraft = {
  name: 'Ring the bell',
  address: 'https://bell.invalid/ring',
  ownerId: 'demo:3',
  topics: ['order.placed'],
};

describe(createDemoWebhookSource, () => {
  it('has webhooks from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(5);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.ownerName, item.appName]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({
      status: 'active',
      ownerName: 'Noor Vale',
      failuresInARow: 0,
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoWebhookSource(harbour, connection);
    const elsewhere = createDemoWebhookSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { name: 'Ring the bell again' });

    expect(await here.find([id])).toMatchObject([
      { name: 'Ring the bell again' },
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

  it('never sends anything to our own network', async () => {
    await expect(
      setup().create({ ...draft, address: 'https://127.0.0.1/keys' }),
    ).rejects.toMatchObject({ status: 409 });
  });
});

function setup() {
  return createDemoWebhookSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
