import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { CaseSource } from '@marketplace/entities/case/contract';
import { canCaseBecome, selectCases } from '@marketplace/entities/case/model';
import {
  SupportToolConnection,
  toOwnId,
} from '@marketplace/sources/support-tool/connection';
import { fromCase, toCase } from './to-case';

/** Cases from the support tool. */
export function createSupportToolCaseSource(
  market: MarketConfiguration,
  connection: SupportToolConnection,
): CaseSource {
  const account = connection.account(market);
  return {
    cannot: ['remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectCases((await account.all('tickets')).map(toCase), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('tickets', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toCase);
    },
    create: async (draft) =>
      toCase(await account.create('tickets', fromCase(draft))),
    async change(id, changes) {
      const theirs = await account.one('tickets', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no case ${id}`);
      const before = toCase(theirs);
      if (changes.status && !canCaseBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This case is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toCase(
        await account.change(
          'tickets',
          theirs.id,
          fromCase({ ...before, ...changes }),
        ),
      );
    },
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} cases in the support tool from here`,
  );
}
