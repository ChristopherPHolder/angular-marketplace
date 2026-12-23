import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CollectionLoader } from '@marketplace/entities/collection/data-access';
import { Collection } from '@marketplace/entities/collection/model';
import { SeasonLoader } from '@marketplace/entities/season/data-access';
import { Season } from '@marketplace/entities/season/model';

/** Finds what the collections planning of a page show. */
@Service()
export class CollectionsPlanningStore {
  private readonly collectionsLoader = inject(CollectionLoader);
  private readonly seasonsLoader = inject(SeasonLoader);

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

  seasons(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Season> | undefined> {
    return this.seasonsLoader.list(request);
  }

  season(id: () => string | undefined): ResourceRef<Season | undefined> {
    return this.seasonsLoader.one(id);
  }
}
