import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  MEDIA_ASSET_KIND,
  MediaAsset,
  MediaAssetDraft,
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
): DataSource<MediaAsset, MediaAssetDraft> {
  return providerSource({
    kind: MEDIA_ASSET_KIND,
    account: connection.account(market),
    resource: 'assets',
    toOwnId,
    toOurs: toMediaAsset,
    toTheirs: fromMediaAsset,
  });
}
