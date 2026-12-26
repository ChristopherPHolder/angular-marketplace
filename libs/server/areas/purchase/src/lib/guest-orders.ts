import { createHash, randomBytes } from 'node:crypto';
import { Clock, Effect } from 'effect';
import type { Order } from '@marketplace/entities/order/model';
import { NotFound } from '@marketplace/server/http';
import type { AreaMarket } from '@marketplace/server/plugins';
import { KeptData } from '@marketplace/server/storage';

interface GuestOrders {
  readonly orderIds: readonly string[];
  readonly since: number;
}

/**
 * The way back to an order for whoever has no account: a key only they have. We
 * keep its hash, so whoever reads what we keep can't look at anybody's order.
 */
export const makeGuestOrders = Effect.fnUntraced(function* ({
  name,
  data,
}: AreaMarket) {
  const kept = (yield* KeptData).records<GuestOrders>(
    `${name}/purchase/guest-orders`,
  );
  return {
    /** Gives the key away once. Nobody can ask for it again. */
    keep: Effect.fnUntraced(function* (orders: readonly Order[]) {
      const key = randomBytes(24).toString('base64url');
      const since = yield* Clock.currentTimeMillis;
      kept.set(hashOf(key), { orderIds: orders.map(({ id }) => id), since });
      return key;
    }),
    find: Effect.fnUntraced(function* (key: string) {
      const found = kept.get(hashOf(key));
      if (!found) return yield* new NotFound();
      const orders = yield* data.find('order', found.orderIds);
      return orders as unknown as readonly Order[];
    }),
  };
});

const hashOf = (key: string) =>
  createHash('sha256').update(key).digest('base64url');
