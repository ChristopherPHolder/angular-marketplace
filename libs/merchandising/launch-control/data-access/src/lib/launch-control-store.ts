import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Release, ReleaseDraft } from '@marketplace/entities/release/model';
import {
  ReleaseLoader,
  ReleaseRepository,
} from '@marketplace/entities/release/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Sales that open at an exact minute. */
@Service()
export class LaunchControlStore extends KindStore<Release, ReleaseDraft> {
  protected readonly domain = 'merchandising/launch-control';
  protected readonly loader = inject(ReleaseLoader);
  protected readonly repository = inject(ReleaseRepository);
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
