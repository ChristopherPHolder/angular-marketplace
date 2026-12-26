import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  MediaAsset,
  MediaAssetDraft,
  MEDIA_ASSET_KIND,
} from '@marketplace/entities/media-asset/model';

/** The files of the current market, from our own backend. */
@Service()
export class MediaAssetRepository extends KindRepository<
  MediaAsset,
  MediaAssetDraft
> {
  readonly kind = MEDIA_ASSET_KIND;
}
