import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  MEDIA_ASSET_KIND,
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { MediaAssetRecord, makeMediaAssets } from './make-media-assets';

/** Files that live in memory. What people change stays until the server stops. */
export function createDemoMediaAssetSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<MediaAsset, MediaAssetDraft> {
  const demo = connection.market(market);

  const settle = (item: MediaAssetRecord): MediaAsset => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
    address:
      item.kind === 'image' && item.picture ? item.picture.src : item.address,
  });
  const table = demo.tableOf(MEDIA_ASSET_KIND, makeMediaAssets, settle);

  return demoSource<MediaAsset, MediaAssetDraft, MediaAssetRecord>({
    kind: MEDIA_ASSET_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'processing',
      address: draft.picture?.src ?? '',
      uploadedAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
