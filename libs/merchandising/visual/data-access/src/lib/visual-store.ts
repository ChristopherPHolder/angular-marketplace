import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CollectionLoader } from '@marketplace/entities/collection/data-access';
import { Collection } from '@marketplace/entities/collection/model';
import { MediaAssetLoader } from '@marketplace/entities/media-asset/data-access';
import { MediaAsset } from '@marketplace/entities/media-asset/model';

/** Finds what the visual of a page show. */
@Service()
export class VisualStore {
  private readonly mediaAssetsLoader = inject(MediaAssetLoader);
  private readonly collectionsLoader = inject(CollectionLoader);

  mediaAssets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<MediaAsset> | undefined> {
    return this.mediaAssetsLoader.list(request);
  }

  mediaAsset(
    id: () => string | undefined,
  ): ResourceRef<MediaAsset | undefined> {
    return this.mediaAssetsLoader.one(id);
  }

  collections(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Collection> | undefined> {
    return this.collectionsLoader.list(request);
  }

  collection(
    id: () => string | undefined,
  ): ResourceRef<Collection | undefined> {
    return this.collectionsLoader.one(id);
  }
}
