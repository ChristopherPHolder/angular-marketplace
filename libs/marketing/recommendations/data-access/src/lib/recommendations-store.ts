import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { SegmentLoader } from '@marketplace/entities/segment/data-access';

/** Which listings are suggested to whom. */
@Service()
export class RecommendationsStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'marketing/recommendations';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  readonly segments = moreOf(SegmentLoader);
  readonly segment = oneOf(SegmentLoader);
}
