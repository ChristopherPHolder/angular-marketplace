import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { User, USER_KIND, UserDraft } from '@marketplace/entities/user/model';
import {
  IdentityProviderConnection,
  toOwnId,
} from '@marketplace/sources/identity-provider/connection';
import { fromUser, toUser } from './to-user';

/** People from the identity provider. Whoever leaves is closed, never deleted. */
export function createIdentityProviderUserSource(
  market: MarketConfiguration,
  connection: IdentityProviderConnection,
): DataSource<User, UserDraft> {
  return providerSource({
    kind: USER_KIND,
    account: connection.account(market),
    resource: 'users',
    toOwnId,
    toOurs: toUser,
    toTheirs: fromUser,
    cannot: ['remove'],
  });
}
