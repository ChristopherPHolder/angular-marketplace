import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Plan, PlanDraft } from '@marketplace/entities/plan/model';
import {
  PlanLoader,
  PlanRepository,
} from '@marketplace/entities/plan/data-access';
import { CoverLoader } from '@marketplace/entities/cover/data-access';

/** The kinds of cover on offer. */
@Service()
export class ProductsStore extends KindStore<Plan, PlanDraft> {
  protected readonly domain = 'insurance/products';
  protected readonly loader = inject(PlanLoader);
  protected readonly repository = inject(PlanRepository);
  protected override readonly moves = ['retired'] as const;
  readonly covers = moreOf(CoverLoader);
  readonly cover = oneOf(CoverLoader);
}
