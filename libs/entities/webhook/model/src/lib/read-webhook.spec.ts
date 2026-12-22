import { readWebhook } from './read-webhook';
import { webhookWords, selectWebhooks } from './select-webhooks';
import type { Webhook } from './webhook';

const webhook: Webhook = {
  id: 'demo:1',
  status: 'active',
  name: 'Tell the warehouse',
  address: 'https://hooks.warehouse.invalid/orders',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  topics: ['order.placed'],
  secretHint: 'whs_…4f1c',
  failuresInARow: 0,
  successRate: 60,
  createdAt: '2026-03-09T12:00:00Z',
};

describe(readWebhook, () => {
  it('reads what we send, and nothing else', () => {
    expect(readWebhook({ ...webhook, surprise: true })).toEqual(webhook);
  });

  it('refuses it without name', () => {
    expect(readWebhook({ ...webhook, name: undefined })).toBeUndefined();
    expect(readWebhook({ ...webhook, status: 'made-up' })).toBeUndefined();
    expect(readWebhook('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readWebhook({ ...webhook, lastDeliveryAt: Symbol() })).toEqual(
      webhook,
    );
  });
});

describe(selectWebhooks, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...webhook, id: `demo:${id}` }));
    const all = [webhook, ...others];

    expect(webhookWords(webhook)).toContain('Tell the warehouse');
    expect(
      selectWebhooks(all, { text: 'tell', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectWebhooks(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectWebhooks(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
