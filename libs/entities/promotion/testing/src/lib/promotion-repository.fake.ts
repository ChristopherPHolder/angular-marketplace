import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { PromotionRepository } from '@marketplace/entities/promotion/data-access';
import {
  Promotion,
  PromotionDraft,
  PROMOTION_KIND,
} from '@marketplace/entities/promotion/model';
import { promotionMother } from './promotion.mother';

/** Keeps promotions in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class PromotionRepositoryFake extends KindRepositoryFake<
  Promotion,
  PromotionDraft
> {
  readonly kind = PROMOTION_KIND;
  protected readonly mother = promotionMother;
}

export function providePromotionRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    PromotionRepositoryFake,
    { provide: PromotionRepository, useExisting: PromotionRepositoryFake },
  ]);
}
