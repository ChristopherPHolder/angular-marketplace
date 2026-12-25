import { Effect } from 'effect';
import type { Order } from '@marketplace/entities/order/model';
import { Addition, Signature } from '@marketplace/purchase/contracts/util';
import { AreaMarket, forEachMarket } from '@marketplace/server/plugins';

/** What people did with a contract. The rest of it is in its order. */
export interface KeptContract {
  readonly additions: readonly Addition[];
  readonly signatures: readonly Signature[];
}

/**
 * Who signed what. In memory: a client keeps it where it has to stay for years.
 * An order that is here already was agreed on: its seller signed when they took
 * it, and its buyer before it went on.
 */
export const makeContractDrawer = Effect.gen(function* () {
  const keptIn = yield* forEachMarket(() =>
    Effect.sync(() => new Map<string, KeptContract>()),
  );
  const find = (all: ReadonlyMap<string, KeptContract>, order: Order) =>
    all.get(order.id) ?? { additions: [], signatures: signaturesOf(order) };
  return {
    find: (market: AreaMarket, order: Order): Effect.Effect<KeptContract> =>
      Effect.map(keptIn(market), (all) => find(all, order)),
    /**
     * Looks and writes in one step: both may sign at the same moment.
     *
     * @param change answers nothing when it isn't possible any more
     */
    change: <Changed extends KeptContract>(
      market: AreaMarket,
      order: Order,
      change: (kept: KeptContract) => Changed | undefined,
    ): Effect.Effect<Changed | undefined> =>
      Effect.map(keptIn(market), (all) => {
        const changed = change(find(all, order));
        if (changed) {
          const { additions, signatures } = changed;
          all.set(order.id, { additions, signatures });
        }
        return changed;
      }),
  };
});

function signaturesOf(order: Order): readonly Signature[] {
  const signed = { place: order.addressName, signedAt: order.placedAt };
  const seller = { side: 'seller', name: order.sellerName, ...signed } as const;
  return ['placed', 'cancelled'].includes(order.status)
    ? [seller]
    : [seller, { side: 'buyer', name: order.buyerName, ...signed }];
}
