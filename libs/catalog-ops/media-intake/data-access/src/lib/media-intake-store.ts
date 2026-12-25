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
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Pictures coming in for products. */
@Service()
export class MediaIntakeStore extends KindStore<MediaAsset, MediaAssetDraft> {
  protected readonly domain = 'catalog-ops/media-intake';
  protected readonly loader = inject(MediaAssetLoader);
  protected readonly repository = inject(MediaAssetRepository);
  protected override readonly moves = ['ready', 'rejected'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
