import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Plan, PlanDraft } from '@marketplace/entities/plan/model';
import {
  PlanLoader,
  PlanRepository,
} from '@marketplace/entities/plan/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** Monthly plans that sellers choose from. */
@Service()
export class SellerPlansStore extends KindStore<Plan, PlanDraft> {
  protected readonly domain = 'commissions/seller-plans';
  protected readonly loader = inject(PlanLoader);
  protected readonly repository = inject(PlanRepository);
  protected override readonly moves = ['offered', 'retired'] as const;
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
