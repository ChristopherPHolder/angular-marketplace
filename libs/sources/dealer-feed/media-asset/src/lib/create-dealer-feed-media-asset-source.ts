import { readOnlySource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  MEDIA_ASSET_KIND,
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';
import {
  DealerFeedConnection,
  toOwnId,
} from '@marketplace/sources/dealer-feed/connection';
import { toMediaAsset } from './to-media-asset';

/** Files from the dealer feed. */
export function createDealerFeedMediaAssetSource(
  market: MarketConfiguration,
  connection: DealerFeedConnection,
): DataSource<MediaAsset, MediaAssetDraft> {
  return readOnlySource({
    kind: MEDIA_ASSET_KIND,
    account: connection.account(market),
    resource: 'photos',
    toOwnId,
    toOurs: toMediaAsset,
  });
}
