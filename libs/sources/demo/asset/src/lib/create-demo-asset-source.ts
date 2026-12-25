import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Asset,
  ASSET_KIND,
  AssetDraft,
  assetProblem,
} from '@marketplace/entities/asset/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { AssetRecord, makeAssets } from './make-assets';

/** Things to lend that live in memory. What people change stays until the server stops. */
export function createDemoAssetSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Asset, AssetDraft> {
  const demo = connection.market(market);

  const settle = (item: AssetRecord): Asset => ({
    ...item,
    storeName: item.storeId ? demo.nameOf('store', item.storeId) : undefined,
  });
  const table = demo.tableOf(ASSET_KIND, makeAssets, settle);

  return demoSource<Asset, AssetDraft, AssetRecord>({
    kind: ASSET_KIND,
    table,
    begin: (draft, id) => ({ status: 'available', ...draft, id }),
    settle,
    problem: (after) => assetProblem(after),
  });
}
