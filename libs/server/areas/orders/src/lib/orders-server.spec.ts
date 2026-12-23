import type { AreaPlugin } from '@marketplace/server/plugins';
import { createPluginServer } from '@marketplace/server/testing';
import { takeOverLateClaims } from './late-claims';
import { ordersServer } from './orders-server';

describe('orders server', () => {
  it('asks the buyer once the parcel is there', async () => {
    const { data, told } = await openMarket();

    await data.change('order', 'demo:1', { status: 'delivered' }, {});

    await expect
      .poll(() => told)
      .toEqual([{ to: 'demo:ada', topic: 'order.delivered' }]);
  });

  it('takes over what a seller doesn’t answer in time, and tells both', async () => {
    const { data, told, lookAt } = await openMarket();

    await lookAt(new Date('2026-05-04T00:00:00Z'));
    expect((await data.findOne('claim', 'demo:5'))['status']).toBe('open');
    await lookAt(new Date('2026-05-06T00:00:00Z'));

    expect((await data.findOne('claim', 'demo:5'))['status']).toBe('escalated');
    await expect
      .poll(() => told)
      .toEqual([
        { to: 'demo:ada', topic: 'claim.escalated' },
        { to: 'demo:ben', topic: 'claim.escalated' },
      ]);
  });

  it('leaves alone what waits for the buyer', async () => {
    const { data, lookAt } = await openMarket('waiting-for-buyer');

    await lookAt(new Date('2026-06-01T00:00:00Z'));

    expect((await data.findOne('claim', 'demo:5'))['status']).toBe(
      'waiting-for-buyer',
    );
  });
});

async function openMarket(status = 'open') {
  let lookAt: (now: Date) => Promise<void> = async () => undefined;
  // The clock only knows real hours, so a test looks for itself.
  const withClock: AreaPlugin = async (app, options) => {
    lookAt = (now) => takeOverLateClaims(options.markets()[0], now);
    await ordersServer(app, options);
  };
  const { data, told } = await createPluginServer(withClock, {
    items: {
      order: [
        {
          id: 'demo:1',
          status: 'shipped',
          buyerId: 'demo:ada',
          sellerId: 'demo:kicks',
        } as { readonly id: string },
      ],
      seller: [{ id: 'demo:kicks', userId: 'demo:ben' } as never],
      claim: [
        {
          id: 'demo:5',
          status,
          orderId: 'demo:1',
          openedById: 'demo:ada',
          answerBy: '2026-05-05T00:00:00Z',
        } as { readonly id: string },
      ],
    },
  });
  return { data, told, lookAt: (now: Date) => lookAt(now) };
}
