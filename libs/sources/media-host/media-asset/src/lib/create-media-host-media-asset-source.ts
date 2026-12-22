import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { MediaAssetSource } from '@marketplace/entities/media-asset/contract';
import {
  canMediaAssetBecome,
  selectMediaAssets,
} from '@marketplace/entities/media-asset/model';
import {
  MediaHostConnection,
  toOwnId,
} from '@marketplace/sources/media-host/connection';
import { fromMediaAsset, toMediaAsset } from './to-media-asset';

/** Files from the media host. */
export function createMediaHostMediaAssetSource(
  market: MarketConfiguration,
  connection: MediaHostConnection,
): MediaAssetSource {
  const account = connection.account(market);
  return {
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectMediaAssets(
        (await account.all('assets')).map(toMediaAsset),
        request,
      ),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('assets', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toMediaAsset);
    },
    create: async (draft) =>
      toMediaAsset(await account.create('assets', fromMediaAsset(draft))),
    async change(id, changes) {
      const theirs = await account.one('assets', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no file ${id}`);
      const before = toMediaAsset(theirs);
      if (changes.status && !canMediaAssetBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This file is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toMediaAsset(
        await account.change(
          'assets',
          theirs.id,
          fromMediaAsset({ ...before, ...changes }),
        ),
      );
    },
    remove: (id) => account.remove('assets', toOwnId(id)),
  };
}
