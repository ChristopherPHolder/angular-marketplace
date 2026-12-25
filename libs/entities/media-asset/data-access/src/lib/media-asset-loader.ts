import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { MediaAsset } from '@marketplace/entities/media-asset/model';
import { MediaAssetRepository } from './media-asset-repository';

/** Loads files for a page, and follows what is asked for. */
@Service()
export class MediaAssetLoader extends KindLoader<MediaAsset> {
  protected readonly repository = inject(MediaAssetRepository);
}
