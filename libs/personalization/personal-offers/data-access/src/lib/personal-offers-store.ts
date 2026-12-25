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
import { SegmentLoader } from '@marketplace/entities/segment/data-access';

/** Offers made for one audience. */
@Service()
export class PersonalOffersStore extends KindStore<Promotion, PromotionDraft> {
  protected readonly domain = 'personalization/personal-offers';
  protected readonly loader = inject(PromotionLoader);
  protected readonly repository = inject(PromotionRepository);
  protected override readonly moves = [
    'planned',
    'active',
    'paused',
    'ended',
  ] as const;
  readonly segments = moreOf(SegmentLoader);
  readonly segment = oneOf(SegmentLoader);
}
