import {
  AssetCard,
  AssetHighlight,
  AssetInspector,
  AssetLabel,
  AssetRow,
  AssetTile,
  AssetWays,
} from '@marketplace/entities/asset/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws things to lend. */
export const assetViews: RecordViews = {
  input: 'asset',
  inputs: 'assets',
  ways: AssetWays,
  row: AssetRow,
  card: AssetCard,
  label: AssetLabel,
  inspector: AssetInspector,
  looks: [AssetLabel, AssetHighlight, AssetCard, AssetTile],
};
