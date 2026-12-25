import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  Promotion,
  PromotionDraft,
} from '@marketplace/entities/promotion/model';
import {
  PromotionLoader,
  PromotionRepository,
} from '@marketplace/entities/promotion/data-access';

/** Codes that take something off the price. */
@Service()
export class CouponsStore extends KindStore<Promotion, PromotionDraft> {
  protected readonly domain = 'marketing/coupons';
  protected readonly loader = inject(PromotionLoader);
  protected readonly repository = inject(PromotionRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
}
