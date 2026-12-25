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

/** Codes that make something cheaper. */
@Service()
export class VouchersStore extends KindStore<Promotion, PromotionDraft> {
  protected readonly domain = 'purchase/vouchers';
  protected readonly loader = inject(PromotionLoader);
  protected readonly repository = inject(PromotionRepository);
}
