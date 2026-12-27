import { Clock, Duration, Effect, Layer, Schedule } from 'effect';
import type { Deadline } from '@marketplace/core/configuration/util';
import {
  Order,
  ORDER_KIND,
  OrderStatus,
} from '@marketplace/entities/order/model';
import { StaysUp } from '@marketplace/server/http';
import { Item, Markets, OpenMarket } from '@marketplace/server/open-market';
import { makeEntityWriter } from './write-entity';

const DAY = Duration.toMillis('1 day');
/** Often enough for deadlines in days. */
const EVERY = Duration.minutes(10);

type Sale = Item & Order;

export interface LateSalesOptions {
  /** Tells whoever has to do something next. */
  readonly remind: (market: OpenMarket, order: Item) => Effect.Effect<void>;
}

/**
 * Sales that stand still longer than their market allows. A real market has a
 * queue for this. Here one server looks at all of them now and then.
 *
 * @returns what looks once, at a moment
 */
export const makeLateSales = Effect.fnUntraced(function* ({
  remind,
}: LateSalesOptions) {
  const markets = yield* Markets;
  const write = yield* makeEntityWriter;
  /** Nobody is reminded twice of the same. */
  const reminded = new Set<string>();

  const move = (market: OpenMarket, before: Sale, status: string) =>
    write.change({ market, kind: 'order', visitor: {} }, before, { status });

  const remindOnce = (market: OpenMarket, order: Sale) =>
    Effect.suspend(() => {
      const key = `${market.name} ${order.id} ${order.status}`;
      if (reminded.has(key)) return Effect.void;
      reminded.add(key);
      return remind(market, order);
    });

  const lookAt = Effect.fnUntraced(function* (market: OpenMarket, now: number) {
    const { deadlines = {} } = (yield* market.configuration).selling ?? {};
    if (!Object.keys(deadlines).length) return;
    for (const item of yield* market.data.all('order')) {
      const order = item as Sale;
      const deadline = deadlines[order.status];
      if (!deadline) continue;
      const waits = now - (yield* waitingSince(market, order));
      if (waits < deadline.days * DAY) continue;
      const next = nextFor(order, deadline);
      if (!next) yield* remindOnce(market, order);
      else if (ORDER_KIND.canBecome(order, next))
        yield* move(market, order, next);
    }
  });

  return Effect.fn('lookForLateSales')(function* (now: number) {
    for (const market of yield* markets.all) {
      yield* lookAt(market, now).pipe(
        Effect.catchCause((cause) =>
          Effect.logError('Looking for late sales', cause),
        ),
        Effect.annotateLogs({ market: market.name }),
      );
    }
  });
});

/** Looks for as long as the server runs. */
export const lateSales = (options: LateSalesOptions) =>
  Layer.effectDiscard(
    Effect.gen(function* () {
      if (!(yield* StaysUp)) return;
      const look = yield* makeLateSales(options);
      yield* Effect.flatMap(Clock.currentTimeMillis, look).pipe(
        Effect.schedule(Schedule.spaced(EVERY)),
        Effect.forkScoped,
      );
    }),
  );

/**
 * Since it got to where it is. Never longer than the deadline exists: a new one
 * doesn't cancel everything that was fine until yesterday.
 */
const waitingSince = Effect.fnUntraced(function* (
  { history, versions }: OpenMarket,
  order: Sale,
) {
  const moved = (yield* history.of('order', order.id)).find(
    ({ changes = [] }) => changes.some(({ field }) => field === 'status'),
  );
  const ruled = (yield* versions.versions).find(({ sections }) =>
    sections.includes('selling'),
  );
  return Math.max(
    Date.parse(moved?.at ?? order.placedAt),
    ruled ? Date.parse(ruled.publishedAt) : 0,
  );
});

/** What it becomes by itself. Nothing, when somebody only hears about it. */
function nextFor(order: Sale, { then }: Deadline): OrderStatus | undefined {
  if (then === 'remind') return undefined;
  if (then === 'cancel') return 'cancelled';
  const next = ORDER_KIND.nextOf(order);
  // Nothing is sent to somebody who comes to get it.
  return order.deliveryMode === 'pickup' && next.includes('ready')
    ? 'ready'
    : next[0];
}
