import {
  MediaAssetCard,
  MediaAssetHighlight,
  MediaAssetInspector,
  MediaAssetLabel,
  MediaAssetRow,
  MediaAssetTile,
  MediaAssetWays,
} from '@marketplace/entities/media-asset/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws files. */
export const mediaAssetViews: RecordViews = {
  input: 'mediaAsset',
  inputs: 'mediaAssets',
  ways: MediaAssetWays,
  row: MediaAssetRow,
  card: MediaAssetCard,
  label: MediaAssetLabel,
  inspector: MediaAssetInspector,
  looks: [MediaAssetLabel, MediaAssetHighlight, MediaAssetCard, MediaAssetTile],
};
