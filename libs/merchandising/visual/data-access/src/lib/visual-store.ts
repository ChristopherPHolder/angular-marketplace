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
import { CollectionLoader } from '@marketplace/entities/collection/data-access';

/** Pictures that sell, and the looks built from them. */
@Service()
export class VisualStore extends KindStore<MediaAsset, MediaAssetDraft> {
  protected readonly domain = 'merchandising/visual';
  protected readonly loader = inject(MediaAssetLoader);
  protected readonly repository = inject(MediaAssetRepository);
  protected override readonly moves = ['ready', 'archived'] as const;
  readonly collections = moreOf(CollectionLoader);
  readonly collection = oneOf(CollectionLoader);
}
