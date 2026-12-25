import { KindViews } from '@marketplace/core/kinds/util';
import { Asset, ASSET_KIND } from '@marketplace/entities/asset/model';
import { AssetHighlight } from './asset-highlight/asset-highlight';

/** What only things to lend have, for the views and pages that all kinds share. */
export const ASSET_VIEWS: KindViews<Asset> = {
  kind: ASSET_KIND,
  highlight: AssetHighlight,
};
