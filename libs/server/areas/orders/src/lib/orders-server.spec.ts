import { Effect } from 'effect';
import { Body } from '@marketplace/server/http';
import { AreaMarkets } from '@marketplace/server/plugins';
import { createPluginServer } from '@marketplace/server/testing';
import { takeOverLateClaims } from './late-claims';
import { ordersServer } from './orders-server';

describe('orders server', () => {
  it('asks the buyer once the parcel is there', async () => {
    const { change, told } = await openMarket();

    await change('order', 'demo:1', { status: 'delivered' });

    await expect
      .poll(() => told)
      .toEqual([{ to: 'demo:ada', topic: 'order.delivered' }]);
  });

  it('takes over what a seller doesn’t answer in time, and tells both', async () => {
    const { claim, told, lookAt } = await openMarket();

    await lookAt(new Date('2026-05-04T00:00:00Z'));
    expect((await claim())['status']).toBe('open');
    await lookAt(new Date('2026-05-06T00:00:00Z'));

    expect((await claim())['status']).toBe('escalated');
    await expect
      .poll(() => told)
      .toEqual([
        { to: 'demo:ada', topic: 'claim.escalated' },
        { to: 'demo:ben', topic: 'claim.escalated' },
      ]);
  });

  it('leaves alone what waits for the buyer', async () => {
    const { claim, lookAt } = await openMarket('waiting-for-buyer');

    await lookAt(new Date('2026-06-01T00:00:00Z'));

    expect((await claim())['status']).toBe('waiting-for-buyer');
  });
});

async function openMarket(status = 'open') {
  const { data, told, run } = await createPluginServer(ordersServer, {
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
  return {
    told,
    change: (kind: string, id: string, changes: Body) =>
      run(data.change(kind, id, changes, {})),
    claim: () => run(data.findOne('claim', 'demo:5')),
    // The clock only knows real hours, so a test looks for itself.
    lookAt: (now: Date) =>
      run(
        Effect.gen(function* () {
          const [market] = yield* AreaMarkets.use(({ all }) => all);
          yield* takeOverLateClaims(market, now.getTime());
        }),
      ),
  };
}
