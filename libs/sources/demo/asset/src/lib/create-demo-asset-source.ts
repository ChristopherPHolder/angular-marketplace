import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { AssetSource } from '@marketplace/entities/asset/contract';
import {
  Asset,
  AssetDraft,
  canAssetBecome,
  assetTitle,
  selectAssets,
  assetProblem,
} from '@marketplace/entities/asset/model';

import { AssetRecord, makeAssets } from './make-assets';

/** Things to lend that live in memory. What people change stays until the server stops. */
export function createDemoAssetSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): AssetSource {
  const demo = connection.market(market);

  const settle = (item: AssetRecord): Asset => ({
    ...item,
    storeName: item.storeId ? demo.nameOf('store', item.storeId) : undefined,
  });
  const table = demo.table<Asset>('asset', assetTitle, (start, chance) =>
    makeAssets(start, chance).map(settle),
  );

  return demoSource<Asset, AssetDraft, AssetRecord>({
    label: 'thing to lend',
    table,
    select: selectAssets,
    begin: (draft, id) => ({ status: 'available', ...draft, id }),
    settle,

    canBecome: canAssetBecome,
    problem: (after) => assetProblem(after),
  });
}
