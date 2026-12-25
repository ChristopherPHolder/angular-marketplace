import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  PurchaseOrder,
  PurchaseOrderDraft,
} from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderLoader,
  PurchaseOrderRepository,
} from '@marketplace/entities/purchase-order/data-access';
import { PlanLoader } from '@marketplace/entities/plan/data-access';

/** Getting goods in before they are needed. */
@Service()
export class SupplyStore extends KindStore<PurchaseOrder, PurchaseOrderDraft> {
  protected readonly domain = 'planning/supply';
  protected readonly loader = inject(PurchaseOrderLoader);
  protected readonly repository = inject(PurchaseOrderRepository);
  protected override readonly moves = [
    'approved',
    'ordered',
    'cancelled',
  ] as const;
  readonly plans = moreOf(PlanLoader);
  readonly chosenPlan = oneOf(PlanLoader);
}
