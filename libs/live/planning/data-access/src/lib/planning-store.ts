import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { LiveShow, LiveShowDraft } from '@marketplace/entities/live-show/model';
import {
  LiveShowLoader,
  LiveShowRepository,
} from '@marketplace/entities/live-show/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Preparing a show. */
@Service()
export class PlanningStore extends KindStore<LiveShow, LiveShowDraft> {
  protected readonly domain = 'live/planning';
  protected readonly loader = inject(LiveShowLoader);
  protected readonly repository = inject(LiveShowRepository);
  protected override readonly moves = ['cancelled'] as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
