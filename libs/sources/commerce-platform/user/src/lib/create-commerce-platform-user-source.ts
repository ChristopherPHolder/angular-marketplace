import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { User, USER_KIND, UserDraft } from '@marketplace/entities/user/model';
import {
  CommercePlatformConnection,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import { fromUser, toUser } from './to-user';

/** People from the shop system. */
export function createCommercePlatformUserSource(
  market: MarketConfiguration,
  connection: CommercePlatformConnection,
): DataSource<User, UserDraft> {
  return providerSource({
    kind: USER_KIND,
    account: connection.account(market),
    resource: 'customers',
    toOwnId,
    toOurs: toUser,
    toTheirs: fromUser,
    cannot: ['remove'],
  });
}
