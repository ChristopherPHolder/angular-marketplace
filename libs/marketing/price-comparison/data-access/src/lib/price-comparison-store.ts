import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  SourceConnection,
  SourceConnectionDraft,
} from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionLoader,
  SourceConnectionRepository,
} from '@marketplace/entities/source-connection/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Sending listings to price comparison sites. */
@Service()
export class PriceComparisonStore extends KindStore<
  SourceConnection,
  SourceConnectionDraft
> {
  protected readonly domain = 'marketing/price-comparison';
  protected readonly loader = inject(SourceConnectionLoader);
  protected readonly repository = inject(SourceConnectionRepository);
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
