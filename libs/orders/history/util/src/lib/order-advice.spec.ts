import { Order, OrderStatus } from '@marketplace/entities/order/model';
import { adviceFor, isLate } from './order-advice';

const NOW = new Date('2026-03-09T12:00:00Z');

describe(adviceFor, () => {
  it('sends somebody to pay what isn’t paid', () => {
    expect(adviceFor(order('placed'), NOW).step).toBe('pay');
  });

  it('asks for nothing while the seller is busy', () => {
    expect(adviceFor(order('paid'), NOW).step).toBeUndefined();
    expect(adviceFor(order('preparing'), NOW).step).toBeUndefined();
  });

  it('gives the number to say where it is picked up', () => {
    expect(adviceFor(order('ready'), NOW)).toMatchObject({
      step: 'confirm',
      values: { number: 'A-10234' },
    });
  });

  it('stops talking about sending back once that time is over', () => {
    const now = order('delivered', { expectedAt: '2026-03-05T12:00:00Z' });
    const longAgo = order('delivered', { expectedAt: '2025-11-05T12:00:00Z' });

    expect(adviceFor(now, NOW).step).toBe('send-back');
    expect(adviceFor(longAgo, NOW).step).toBe('again');
  });

  it('notices when it should have been here', () => {
    const late = order('shipped', { expectedAt: '2026-03-07T12:00:00Z' });
    const today = order('shipped', { expectedAt: '2026-03-09T08:00:00Z' });

    expect(isLate(late, NOW)).toBe(true);
    expect(isLate(today, NOW)).toBe(false);
    expect(adviceFor(late, NOW).text).toContain('It should be here by now');
  });

  function order(status: OrderStatus, changes: Partial<Order> = {}): Order {
    return {
      status,
      number: 'A-10234',
      deliveryMode: 'parcel',
      placedAt: '2026-03-01T12:00:00Z',
      ...changes,
    } as Order;
  }
});
