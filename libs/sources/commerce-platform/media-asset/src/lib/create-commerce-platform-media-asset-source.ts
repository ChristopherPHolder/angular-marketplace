import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { MediaAssetSource } from '@marketplace/entities/media-asset/contract';
import { selectMediaAssets } from '@marketplace/entities/media-asset/model';
import {
  CommercePlatformConnection,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import { fromMediaAsset, toMediaAsset } from './to-media-asset';

/** Files from the shop system. */
export function createCommercePlatformMediaAssetSource(
  market: MarketConfiguration,
  connection: CommercePlatformConnection,
): MediaAssetSource {
  const account = connection.account(market);
  return {
    cannot: ['change'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectMediaAssets(
        (await account.all('files')).map(toMediaAsset),
        request,
      ),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('files', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toMediaAsset);
    },
    create: async (draft) =>
      toMediaAsset(await account.create('files', fromMediaAsset(draft))),
    change: () => refuse('change'),
    remove: (id) => account.remove('files', toOwnId(id)),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} files in the shop system from here`,
  );
}
