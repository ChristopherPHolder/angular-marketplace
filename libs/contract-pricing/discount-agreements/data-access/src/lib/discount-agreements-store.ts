import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Contract, ContractDraft } from '@marketplace/entities/contract/model';
import {
  ContractLoader,
  ContractRepository,
} from '@marketplace/entities/contract/data-access';
import { PromotionLoader } from '@marketplace/entities/promotion/data-access';

/** Discounts promised in writing. */
@Service()
export class DiscountAgreementsStore extends KindStore<
  Contract,
  ContractDraft
> {
  protected readonly domain = 'contract-pricing/discount-agreements';
  protected readonly loader = inject(ContractLoader);
  protected readonly repository = inject(ContractRepository);
  protected override readonly moves = ['ended'] as const;
  readonly promotions = moreOf(PromotionLoader);
  readonly promotion = oneOf(PromotionLoader);
}
