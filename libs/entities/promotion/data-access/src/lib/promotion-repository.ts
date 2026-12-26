import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Promotion,
  PromotionDraft,
  PROMOTION_KIND,
} from '@marketplace/entities/promotion/model';

/** The promotions of the current market, from our own backend. */
@Service()
export class PromotionRepository extends KindRepository<
  Promotion,
  PromotionDraft
> {
  readonly kind = PROMOTION_KIND;
}
