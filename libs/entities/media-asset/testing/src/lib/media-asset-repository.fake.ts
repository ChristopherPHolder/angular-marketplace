import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { MediaAssetRepository } from '@marketplace/entities/media-asset/data-access';
import {
  MediaAsset,
  MediaAssetDraft,
  MEDIA_ASSET_KIND,
} from '@marketplace/entities/media-asset/model';
import { mediaAssetMother } from './media-asset.mother';

/** Keeps files in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class MediaAssetRepositoryFake extends KindRepositoryFake<
  MediaAsset,
  MediaAssetDraft
> {
  readonly kind = MEDIA_ASSET_KIND;
  protected readonly mother = mediaAssetMother;
}

export function provideMediaAssetRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    MediaAssetRepositoryFake,
    { provide: MediaAssetRepository, useExisting: MediaAssetRepositoryFake },
  ]);
}
