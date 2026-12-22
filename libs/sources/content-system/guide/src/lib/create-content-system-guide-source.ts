import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { GuideSource } from '@marketplace/entities/guide/contract';
import {
  canGuideBecome,
  selectGuides,
} from '@marketplace/entities/guide/model';
import {
  ContentSystemConnection,
  toOwnId,
} from '@marketplace/sources/content-system/connection';
import { fromGuide, toGuide } from './to-guide';

/** Guides from the content system. */
export function createContentSystemGuideSource(
  market: MarketConfiguration,
  connection: ContentSystemConnection,
): GuideSource {
  const account = connection.account(market);
  return {
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectGuides((await account.all('articles')).map(toGuide), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('articles', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toGuide);
    },
    create: async (draft) =>
      toGuide(await account.create('articles', fromGuide(draft))),
    async change(id, changes) {
      const theirs = await account.one('articles', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no guide ${id}`);
      const before = toGuide(theirs);
      if (changes.status && !canGuideBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This guide is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toGuide(
        await account.change(
          'articles',
          theirs.id,
          fromGuide({ ...before, ...changes }),
        ),
      );
    },
    remove: (id) => account.remove('articles', toOwnId(id)),
  };
}
