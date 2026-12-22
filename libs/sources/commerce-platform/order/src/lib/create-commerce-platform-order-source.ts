import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { OrderSource } from '@marketplace/entities/order/contract';
import {
  canOrderBecome,
  selectOrders,
} from '@marketplace/entities/order/model';
import {
  CommercePlatformConnection,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import { fromOrder, toOrder } from './to-order';

/** Orders from the shop system. */
export function createCommercePlatformOrderSource(
  market: MarketConfiguration,
  connection: CommercePlatformConnection,
): OrderSource {
  const account = connection.account(market);
  return {
    cannot: ['remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectOrders((await account.all('orders')).map(toOrder), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('orders', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toOrder);
    },
    create: async (draft) =>
      toOrder(await account.create('orders', fromOrder(draft))),
    async change(id, changes) {
      const theirs = await account.one('orders', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no order ${id}`);
      const before = toOrder(theirs);
      if (changes.status && !canOrderBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This order is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toOrder(
        await account.change(
          'orders',
          theirs.id,
          fromOrder({ ...before, ...changes }),
        ),
      );
    },
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} orders in the shop system from here`,
  );
}
