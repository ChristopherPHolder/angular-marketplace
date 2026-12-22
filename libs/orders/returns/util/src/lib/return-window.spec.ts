import { Order } from '@marketplace/entities/order/model';
import { returnWindowOf } from './return-window';

const NOW = new Date('2026-03-09T12:00:00Z');

describe(returnWindowOf, () => {
  it('counts thirty days from when it arrived', () => {
    expect(windowOf({ expectedAt: '2026-03-01T18:00:00Z' })).toEqual({
      state: 'open',
      lastDay: '2026-03-31',
      daysLeft: 22,
    });
  });

  it('lets the last day count', () => {
    expect(windowOf({ expectedAt: '2026-02-07T18:00:00Z' })).toMatchObject({
      state: 'open',
      daysLeft: 0,
    });
    expect(windowOf({ expectedAt: '2026-02-06T18:00:00Z' })).toEqual({
      state: 'over',
      lastDay: '2026-03-08',
    });
  });

  it('waits until it is here', () => {
    expect(windowOf({ status: 'shipped' })).toEqual({ state: 'not-here-yet' });
  });

  it('takes nothing back that was never there', () => {
    expect(windowOf({ status: 'cancelled' })).toEqual({ state: 'never' });
    expect(windowOf({ deliveryMode: 'digital' })).toEqual({ state: 'never' });
  });

  function windowOf(changes: Partial<Order>) {
    return returnWindowOf(
      {
        status: 'delivered',
        deliveryMode: 'parcel',
        placedAt: '2026-03-01T12:00:00Z',
        ...changes,
      },
      NOW,
    );
  }
});
