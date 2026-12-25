import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Supplier, SupplierDraft } from '@marketplace/entities/supplier/model';
import {
  SupplierLoader,
  SupplierRepository,
} from '@marketplace/entities/supplier/data-access';
import { PlanLoader } from '@marketplace/entities/plan/data-access';

/** Telling suppliers what is coming, and hearing what they can do. */
@Service()
export class SupplierCollaborationStore extends KindStore<
  Supplier,
  SupplierDraft
> {
  protected readonly domain = 'planning/supplier-collaboration';
  protected readonly loader = inject(SupplierLoader);
  protected readonly repository = inject(SupplierRepository);
  protected override readonly moves = ['approved', 'paused'] as const;
  readonly plans = moreOf(PlanLoader);
  readonly chosenPlan = oneOf(PlanLoader);
}
