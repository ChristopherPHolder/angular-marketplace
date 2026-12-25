import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Recall, RecallDraft } from '@marketplace/entities/recall/model';
import {
  RecallLoader,
  RecallRepository,
} from '@marketplace/entities/recall/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Dangerous products and the people who own them. */
@Service()
export class ProductRecallsStore extends KindStore<Recall, RecallDraft> {
  protected readonly domain = 'trust-safety/product-recalls';
  protected readonly loader = inject(RecallLoader);
  protected readonly repository = inject(RecallRepository);
  protected override readonly moves = ['open', 'done', 'cancelled'] as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
