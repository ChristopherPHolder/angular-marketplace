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
import { ItemsStore } from '@marketplace/product-data/items/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Pictures of items. */
@Service()
export class PicturesStore extends KindStore<MediaAsset, MediaAssetDraft> {
  protected readonly domain = 'product-data/pictures';
  protected readonly loader = inject(MediaAssetLoader);
  protected readonly repository = inject(MediaAssetRepository);
  protected override readonly moves = [
    'ready',
    'rejected',
    'archived',
  ] as const;
  protected override readonly leavesTracesIn = [inject(ItemsStore)];
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
