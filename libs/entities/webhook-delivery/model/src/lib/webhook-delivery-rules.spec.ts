import type { WebhookDelivery } from './webhook-delivery';
import {
  MOST_DELIVERY_ATTEMPTS,
  canWebhookDeliveryBecome,
  isWebhookDeliveryOpen,
  minutesUntilNextAttempt,
  nextWebhookDeliveryStatuses,
  wasDelivered,
} from './webhook-delivery-rules';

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
const create = (changes: Partial<WebhookDelivery> = {}): WebhookDelivery => ({
  ...webhookDelivery,
  ...changes,
});

describe('the rules of a message', () => {
  it('goes from waiting only where it may', () => {
    const one = create({ status: 'waiting' });

    expect(nextWebhookDeliveryStatuses(one)).toEqual([
      'delivered',
      'retrying',
      'failed',
    ]);
    expect(canWebhookDeliveryBecome(one, 'delivered')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isWebhookDeliveryOpen(create({ status: 'waiting' }))).toBe(true);
    expect(isWebhookDeliveryOpen(create({ status: 'delivered' }))).toBe(false);
  });

  it('waits longer every time and then gives up', () => {
    const waits = Array.from({ length: MOST_DELIVERY_ATTEMPTS }, (_, index) =>
      minutesUntilNextAttempt(index + 1),
    );

    expect(waits).toEqual([1, 5, 30, 120, 720, undefined]);
  });

  it('takes only a yes for a yes', () => {
    expect(
      [200, 204, 301, 404, 503, undefined].map((statusCode) =>
        wasDelivered({ statusCode }),
      ),
    ).toEqual([true, true, false, false, false, false]);
  });
});
