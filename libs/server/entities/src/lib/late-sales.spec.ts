// @vitest-environment node
import { OpenMarket } from '@marketplace/server/open-market';
import { orderMother } from '@marketplace/entities/order/testing';
import { createMarketServer } from '@marketplace/server/testing';
import { EntityChange } from './entity-routes';
import { LateSales } from './late-sales';

const DAY = 86_400_000;
const inDays = (days: number) => new Date(Date.now() + days * DAY);

describe(LateSales, () => {
  it('cancels what nobody pays, and tells people', async () => {
    const { late, changes, statusOf } = await open({
      placed: { days: 3, then: 'cancel' },
    });

    await late.look(inDays(2));
    expect(changes).toEqual([]);
    await late.look(inDays(4));

    expect(await statusOf('demo:1')).toBe('cancelled');
    expect(await statusOf('demo:2')).toBe('preparing');
    expect(changes).toMatchObject([
      { kind: 'order', before: { status: 'placed' }, visitor: {} },
    ]);
  });

  it('starts to count when the deadline does, however old the order is', async () => {
    const { late, statusOf } = await open({
      placed: { days: 3, then: 'cancel' },
    });

    await late.look(new Date());

    expect(await statusOf('demo:1')).toBe('placed');
  });

  it('goes on, and to the counter when somebody picks it up', async () => {
    const { late, statusOf } = await open({
      preparing: { days: 1, then: 'go-on' },
    });

    await late.look(inDays(2));

    expect(await statusOf('demo:2')).toBe('ready');
  });

  it('reminds people once', async () => {
    const { late, reminded, changes } = await open({
      placed: { days: 1, then: 'remind' },
    });

    await late.look(inDays(2));
    await late.look(inDays(3));

    expect(reminded).toEqual(['demo:1']);
    expect(changes).toEqual([]);
  });

  async function open(deadlines: object) {
    const placedAt = '2026-01-01T10:00:00Z';
    let market: OpenMarket | undefined;
    const changes: EntityChange[] = [];
    const reminded: string[] = [];
    let late: LateSales | undefined;
    await createMarketServer(
      async (_app, { markets }) => {
        market = markets.get('sneakers');
        late = new LateSales({
          markets,
          onChange: (change) => changes.push(change),
          remind: async (_market, { id }) => void reminded.push(id),
          report: (error) => {
            throw error;
          },
        });
      },
      {
        items: {
          order: [
            orderMother.build({ id: 'demo:1', status: 'placed', placedAt }),
            orderMother.build({
              id: 'demo:2',
              status: 'preparing',
              deliveryMode: 'pickup',
              placedAt,
            }),
          ],
        },
      },
    );
    if (!market || !late) throw new Error('No market');
    const { versions, data } = market;
    versions.save(1, { selling: { deadlines } }, 'Elif');
    versions.publish(2, undefined, 'Elif');
    return {
      late,
      changes,
      reminded,
      statusOf: async (id: string) =>
        (await data.findOne('order', id))['status'],
    };
  }
});
