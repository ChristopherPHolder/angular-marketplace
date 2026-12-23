import { readWebhookDelivery } from './read-webhook-delivery';
import {
  webhookDeliveryWords,
  selectWebhookDeliveries,
} from './select-webhook-deliveries';
import type { WebhookDelivery } from './webhook-delivery';

const webhookDelivery: WebhookDelivery = {
  id: 'demo:1',
  status: 'waiting',
  webhookId: 'demo:1',
  webhookName: 'Somebody',
  topic: 'order.placed',
  body: { topic: 'order.placed' },
  attempts: [{ at: '2026-03-09T12:00:00Z', milliseconds: 40 }],
  createdAt: '2026-03-09T12:00:00Z',
};

describe(readWebhookDelivery, () => {
  it('reads what we send, and nothing else', () => {
    expect(readWebhookDelivery({ ...webhookDelivery, surprise: true })).toEqual(
      webhookDelivery,
    );
  });

  it('refuses it without webhookId', () => {
    expect(
      readWebhookDelivery({ ...webhookDelivery, webhookId: undefined }),
    ).toBeUndefined();
    expect(
      readWebhookDelivery({ ...webhookDelivery, status: 'made-up' }),
    ).toBeUndefined();
    expect(readWebhookDelivery('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(
      readWebhookDelivery({ ...webhookDelivery, nextAttemptAt: Symbol() }),
    ).toEqual(webhookDelivery);
  });
});

describe(selectWebhookDeliveries, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...webhookDelivery,
      id: `demo:${id}`,
    }));
    const all = [webhookDelivery, ...others];

    expect(webhookDeliveryWords(webhookDelivery)).toContain('order.placed');
    expect(
      selectWebhookDeliveries(all, {
        text: 'order.placed',
        sort: '-id',
        pageSize: 3,
      }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectWebhookDeliveries(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectWebhookDeliveries(all, { text: 'zebra crossing' }).total).toBe(
      0,
    );
  });
});
