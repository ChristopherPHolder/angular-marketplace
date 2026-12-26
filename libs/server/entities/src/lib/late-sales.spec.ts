// @vitest-environment node
import { Effect } from 'effect';
import { orderMother } from '@marketplace/entities/order/testing';
import { createMarketServer } from '@marketplace/server/testing';
import { EntityChange, onEntityChanges } from '@marketplace/server/open-market';
import { makeLateSales } from './late-sales';

const DAY = 86_400_000;
const inDays = (days: number) => Date.now() + days * DAY;

describe('late sales', () => {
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

    await late.look(Date.now());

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
    const changes: EntityChange[] = [];
    const reminded: string[] = [];
    const server = await createMarketServer(
      onEntityChanges(
        (change) => Effect.sync(() => void changes.push(change)),
        { when: 'at-once' },
      ),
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
    const { versions, data } = await server.market();
    await server.run(versions.save(1, { selling: { deadlines } }, 'Elif'));
    await server.run(versions.publish(2, undefined, 'Elif'));
    const look = await server.run(
      makeLateSales({
        remind: (_market, { id }) => Effect.sync(() => void reminded.push(id)),
      }),
    );
    return {
      late: { look: (now: number) => server.run(look(now)) },
      changes,
      reminded,
      statusOf: async (id: string) =>
        (await server.run(data.findOne('order', id)))['status'],
    };
  }
});
