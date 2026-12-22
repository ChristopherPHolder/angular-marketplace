import { OrderStatus } from '@marketplace/entities/order/model';
import { problemsWith } from './problems';

describe(problemsWith, () => {
  it('knows that nothing breaks before it arrives', () => {
    expect(reasons('shipped', '2026-03-05')).toEqual([
      'not-arrived',
      'unknown-payment',
    ]);
  });

  it('waits until the day it was promised for', () => {
    expect(reasons('shipped', '2026-03-12')).toEqual(['unknown-payment']);
  });

  it('knows what can be wrong with something that is here', () => {
    expect(reasons('delivered', '2026-03-05')).toEqual([
      'not-arrived',
      'damaged',
      'not-as-described',
      'unknown-payment',
    ]);
  });

  it('has nothing to say about what nobody paid', () => {
    expect(reasons('placed', '2026-03-05')).toEqual([]);
  });

  function reasons(status: OrderStatus, expectedAt: string) {
    return problemsWith(
      { status, expectedAt, placedAt: '2026-03-01' },
      new Date('2026-03-09T12:00:00Z'),
    ).map(({ reason }) => reason);
  }
});
