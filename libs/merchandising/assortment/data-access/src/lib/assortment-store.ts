import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Plan, PlanDraft } from '@marketplace/entities/plan/model';
import {
  PlanLoader,
  PlanRepository,
} from '@marketplace/entities/plan/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Which goods are carried, and how much choice there is. */
@Service()
export class AssortmentStore extends KindStore<Plan, PlanDraft> {
  protected readonly domain = 'merchandising/assortment';
  protected readonly loader = inject(PlanLoader);
  protected readonly repository = inject(PlanRepository);
  protected override readonly moves = ['retired'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
