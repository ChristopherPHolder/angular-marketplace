import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';
import {
  MediaAssetLoader,
  MediaAssetRepository,
} from '@marketplace/entities/media-asset/data-access';
import { PolicyLoader } from '@marketplace/entities/policy/data-access';

/** Pictures that show goods truthfully. */
@Service()
export class PhotoStandardsStore extends KindStore<
  MediaAsset,
  MediaAssetDraft
> {
  protected readonly domain = 'quality/photo-standards';
  protected readonly loader = inject(MediaAssetLoader);
  protected readonly repository = inject(MediaAssetRepository);
  protected override readonly moves = [
    'ready',
    'rejected',
    'archived',
  ] as const;
  readonly policies = moreOf(PolicyLoader);
  readonly policy = oneOf(PolicyLoader);
}
