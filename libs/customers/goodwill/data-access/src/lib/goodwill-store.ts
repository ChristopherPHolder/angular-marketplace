import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Promotion,
  PromotionDraft,
} from '@marketplace/entities/promotion/model';
import {
  PromotionLoader,
  PromotionRepository,
} from '@marketplace/entities/promotion/data-access';
import { TimelinesStore } from '@marketplace/customers/timelines/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Making up for what went wrong. */
@Service()
export class GoodwillStore extends KindStore<Promotion, PromotionDraft> {
  protected readonly domain = 'customers/goodwill';
  protected readonly loader = inject(PromotionLoader);
  protected readonly repository = inject(PromotionRepository);
  protected override readonly moves = ['ended'] as const;
  protected override readonly leavesTracesIn = [inject(TimelinesStore)];
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
