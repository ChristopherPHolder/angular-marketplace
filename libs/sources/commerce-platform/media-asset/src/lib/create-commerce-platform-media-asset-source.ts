import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  MEDIA_ASSET_KIND,
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';
import {
  CommercePlatformConnection,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import { fromMediaAsset, toMediaAsset } from './to-media-asset';

/** Files from the shop system. */
export function createCommercePlatformMediaAssetSource(
  market: MarketConfiguration,
  connection: CommercePlatformConnection,
): DataSource<MediaAsset, MediaAssetDraft> {
  return providerSource({
    kind: MEDIA_ASSET_KIND,
    account: connection.account(market),
    resource: 'files',
    toOwnId,
    toOurs: toMediaAsset,
    toTheirs: fromMediaAsset,
    cannot: ['change'],
  });
}
