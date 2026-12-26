import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionRepository } from './promotion-repository';

/** Loads promotions for a page, and follows what is asked for. */
@Service()
export class PromotionLoader extends KindLoader<Promotion> {
  protected readonly repository = inject(PromotionRepository);
}
