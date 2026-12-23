import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { ReleaseLoader } from '@marketplace/entities/release/data-access';
import { Release } from '@marketplace/entities/release/model';

/** Finds what the launch control of a page show. */
@Service()
export class LaunchControlStore {
  private readonly releasesLoader = inject(ReleaseLoader);
  private readonly listingsLoader = inject(ListingLoader);

  releases(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Release> | undefined> {
    return this.releasesLoader.list(request);
  }

  release(id: () => string | undefined): ResourceRef<Release | undefined> {
    return this.releasesLoader.one(id);
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }
}
