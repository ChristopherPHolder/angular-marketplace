import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Store, StoreDraft } from '@marketplace/entities/store/model';
import {
  StoreLoader,
  StoreRepository,
} from '@marketplace/entities/store/data-access';
import { PlanLoader } from '@marketplace/entities/plan/data-access';

/** Room and hands in warehouses and shops. */
@Service()
export class CapacityStore extends KindStore<Store, StoreDraft> {
  protected readonly domain = 'planning/capacity';
  protected readonly loader = inject(StoreLoader);
  protected readonly repository = inject(StoreRepository);
  protected override readonly moves = ['open', 'on-a-break', 'closed'] as const;
  readonly plans = moreOf(PlanLoader);
  readonly chosenPlan = oneOf(PlanLoader);
}
