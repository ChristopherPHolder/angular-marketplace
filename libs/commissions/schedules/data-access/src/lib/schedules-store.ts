import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { RateCard, RateCardDraft } from '@marketplace/entities/rate-card/model';
import {
  RateCardLoader,
  RateCardRepository,
} from '@marketplace/entities/rate-card/data-access';
import { CategoryLoader } from '@marketplace/entities/category/data-access';

/** Rates by category. */
@Service()
export class SchedulesStore extends KindStore<RateCard, RateCardDraft> {
  protected readonly domain = 'commissions/schedules';
  protected readonly loader = inject(RateCardLoader);
  protected readonly repository = inject(RateCardRepository);
  protected override readonly moves = ['active', 'retired'] as const;
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);
}
