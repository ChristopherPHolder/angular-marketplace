import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { User, USER_KIND, UserDraft } from '@marketplace/entities/user/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeUsers } from './make-users';

/** People that live in memory. What people change stays until the server stops. */
export function createDemoUserSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<User, UserDraft> {
  const demo = connection.market(market);

  const settle = (item: User): User => item;
  const table = demo.tableOf(USER_KIND, makeUsers, settle);

  return demoSource<User, UserDraft, User>({
    kind: USER_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'active',
      verified: false,
      joinedAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
