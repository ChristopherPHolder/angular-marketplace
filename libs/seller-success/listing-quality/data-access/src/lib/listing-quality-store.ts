import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** Making listings easier to find and buy. */
@Service()
export class ListingQualityStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'seller-success/listing-quality';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly moves = ['paused', 'live'] as const;
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
