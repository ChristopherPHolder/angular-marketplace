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
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** Fees we give up to win sellers. */
@Service()
export class IncentiveOffersStore extends KindStore<Promotion, PromotionDraft> {
  protected readonly domain = 'commissions/incentive-offers';
  protected readonly loader = inject(PromotionLoader);
  protected readonly repository = inject(PromotionRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
