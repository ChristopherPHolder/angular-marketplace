import { KindViews } from '@marketplace/core/kinds/util';
import {
  MediaAsset,
  MEDIA_ASSET_KIND,
} from '@marketplace/entities/media-asset/model';
import { MediaAssetHighlight } from './media-asset-highlight/media-asset-highlight';

/** What only files have, for the views and pages that all kinds share. */
export const MEDIA_ASSET_VIEWS: KindViews<MediaAsset> = {
  kind: MEDIA_ASSET_KIND,
  highlight: MediaAssetHighlight,
};
