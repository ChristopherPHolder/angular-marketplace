import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';
import {
  MediaAssetLoader,
  MediaAssetRepository,
} from '@marketplace/entities/media-asset/data-access';

/** Logos, colours and pictures everyone should use. */
@Service()
export class BrandKitStore extends KindStore<MediaAsset, MediaAssetDraft> {
  protected readonly domain = 'marketing/brand-kit';
  protected readonly loader = inject(MediaAssetLoader);
  protected readonly repository = inject(MediaAssetRepository);
  protected override readonly moves = ['ready', 'archived'] as const;
}
