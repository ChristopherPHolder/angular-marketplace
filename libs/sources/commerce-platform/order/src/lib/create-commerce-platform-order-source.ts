import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Order,
  ORDER_KIND,
  OrderDraft,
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
): DataSource<Order, OrderDraft> {
  return providerSource({
    kind: ORDER_KIND,
    account: connection.account(market),
    resource: 'orders',
    toOwnId,
    toOurs: toOrder,
    toTheirs: fromOrder,
    cannot: ['remove'],
  });
}
