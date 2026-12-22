import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { MediaAssetSource } from '@marketplace/entities/media-asset/contract';
import { selectMediaAssets } from '@marketplace/entities/media-asset/model';
import {
  DealerFeedConnection,
  toOwnId,
} from '@marketplace/sources/dealer-feed/connection';
import { toMediaAsset } from './to-media-asset';

/** Files from the dealer feed. */
export function createDealerFeedMediaAssetSource(
  market: MarketConfiguration,
  connection: DealerFeedConnection,
): MediaAssetSource {
  const account = connection.account(market);
  return {
    cannot: ['create', 'change', 'remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectMediaAssets(
        (await account.all('photos')).map(toMediaAsset),
        request,
      ),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('photos', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toMediaAsset);
    },
    create: () => refuse('make'),
    change: () => refuse('change'),
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} files in the dealer feed from here`,
  );
}
