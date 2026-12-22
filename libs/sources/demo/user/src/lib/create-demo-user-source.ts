import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { UserSource } from '@marketplace/entities/user/contract';
import {
  User,
  UserDraft,
  canUserBecome,
  userTitle,
  selectUsers,
} from '@marketplace/entities/user/model';

import { makeUsers } from './make-users';

/** People that live in memory. What people change stays until the server stops. */
export function createDemoUserSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): UserSource {
  const demo = connection.market(market);

  const settle = (item: User): User => item;
  const table = demo.table<User>('user', userTitle, (start, chance) =>
    makeUsers(start, chance).map(settle),
  );

  return demoSource<User, UserDraft, User>({
    label: 'person',
    table,
    select: selectUsers,
    begin: (draft, id) => ({
      status: 'active',
      verified: false,
      purchases: 0,
      joinedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canUserBecome,
  });
}
