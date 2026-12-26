import { createHash, randomBytes } from 'node:crypto';
import { Clock, Effect } from 'effect';
import type { Order } from '@marketplace/entities/order/model';
import { Conflict, NotFound, NotSignedIn } from '@marketplace/server/http';
import type { AreaMarket, MarketItems } from '@marketplace/server/plugins';
import type { SignedIn, Visitor } from '@marketplace/server/session';
import { KeptData } from '@marketplace/server/storage';

interface GuestOrders {
  readonly orderIds: readonly string[];
  readonly since: number;
  /** Once they are in somebody's account. From then on only they see them here. */
  readonly ownerId?: string;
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
  const find = Effect.fnUntraced(function* (key: string, { user }: Visitor) {
    const found = kept.get(hashOf(key));
    if (!found) return yield* new NotFound();
    if (found.ownerId && !user) {
      return yield* new NotSignedIn({ message: 'Sign in first' });
    }
    if (found.ownerId && found.ownerId !== user?.id) {
      return yield* new NotFound();
    }
    const orders = yield* data.find('order', found.orderIds);
    return {
      orders: orders as unknown as readonly Order[],
      isYours: Boolean(found.ownerId),
    };
  });

  return {
    /** Gives the key away once. Nobody can ask for it again. */
    keep: Effect.fnUntraced(function* (orders: readonly Order[]) {
      const key = randomBytes(24).toString('base64url');
      const since = yield* Clock.currentTimeMillis;
      kept.set(hashOf(key), { orderIds: orders.map(({ id }) => id), since });
      return key;
    }),
    find,
    /** Whoever has the key and an account may put them together, once. */
    claim: Effect.fnUntraced(function* (key: string, owner: SignedIn) {
      const { orders, isYours } = yield* find(key, owner);
      if (isYours) return { orders, isYours };
      if (orders.some(({ sellerId }) => sellerId === owner.sellerId)) {
        return yield* new Conflict({ message: 'You can’t buy from yourself' });
      }
      const mine = yield* handOver(data, orders, owner);
      const orderIds = orders.map(({ id }) => id);
      const { id: ownerId } = owner.user;
      const since = yield* Clock.currentTimeMillis;
      kept.set(hashOf(key), { orderIds, since, ownerId });
      return { orders: mine, isYours: true };
    }),
  };
});

/** The orders with everything that came of them. Nobody signs in as the guest, so that person is done. */
const handOver = Effect.fnUntraced(function* (
  data: MarketItems,
  orders: readonly Order[],
  owner: SignedIn,
) {
  const { id: userId } = owner.user;
  const guestIds = [...new Set(orders.map(({ buyerId }) => buyerId))];
  yield* Effect.forEach(guestIds, (guestId) =>
    Effect.gen(function* () {
      const payments = yield* data.all('payment', {
        filters: { payerId: guestId },
      });
      const addresses = yield* data.all('address', {
        filters: { userId: guestId },
      });
      yield* Effect.forEach(payments, ({ id }) =>
        data.change('payment', id, { payerId: userId }, owner),
      );
      yield* Effect.forEach(addresses, ({ id }) =>
        data.change('address', id, { userId, preferred: false }, owner),
      );
      yield* data.change('user', guestId, { status: 'closed' }, owner);
    }),
  );
  const mine = yield* Effect.forEach(orders, ({ id }) =>
    data.change('order', id, { buyerId: userId }, owner),
  );
  return mine as unknown as readonly Order[];
});

const hashOf = (key: string) =>
  createHash('sha256').update(key).digest('base64url');
