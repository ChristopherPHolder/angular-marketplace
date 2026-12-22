import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { UserSource } from '@marketplace/entities/user/contract';
import { canUserBecome, selectUsers } from '@marketplace/entities/user/model';
import {
  CommercePlatformConnection,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import { fromUser, toUser } from './to-user';

/** People from the shop system. */
export function createCommercePlatformUserSource(
  market: MarketConfiguration,
  connection: CommercePlatformConnection,
): UserSource {
  const account = connection.account(market);
  return {
    cannot: ['remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectUsers((await account.all('customers')).map(toUser), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('customers', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toUser);
    },
    create: async (draft) =>
      toUser(await account.create('customers', fromUser(draft))),
    async change(id, changes) {
      const theirs = await account.one('customers', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no person ${id}`);
      const before = toUser(theirs);
      if (changes.status && !canUserBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This person is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toUser(
        await account.change(
          'customers',
          theirs.id,
          fromUser({ ...before, ...changes }),
        ),
      );
    },
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} people in the shop system from here`,
  );
}
