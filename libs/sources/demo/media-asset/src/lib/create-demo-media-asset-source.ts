import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { MediaAssetSource } from '@marketplace/entities/media-asset/contract';
import {
  MediaAsset,
  MediaAssetDraft,
  canMediaAssetBecome,
  mediaAssetTitle,
  selectMediaAssets,
} from '@marketplace/entities/media-asset/model';

import { MediaAssetRecord, makeMediaAssets } from './make-media-assets';

/** Files that live in memory. What people change stays until the server stops. */
export function createDemoMediaAssetSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): MediaAssetSource {
  const demo = connection.market(market);

  const settle = (item: MediaAssetRecord): MediaAsset => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
    address:
      item.kind === 'image' && item.picture ? item.picture.src : item.address,
  });
  const table = demo.table<MediaAsset>(
    'media-asset',
    mediaAssetTitle,
    (start, chance) => makeMediaAssets(start, chance).map(settle),
  );

  return demoSource<MediaAsset, MediaAssetDraft, MediaAssetRecord>({
    label: 'file',
    table,
    select: selectMediaAssets,
    begin: (draft, id) => ({
      status: 'processing',
      address: draft.picture?.src ?? '',
      uploadedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canMediaAssetBecome,
  });
}
