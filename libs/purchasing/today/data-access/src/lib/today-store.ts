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
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** What buyers have to do today. */
@Service()
export class TodayStore extends KindStore<PurchaseOrder, PurchaseOrderDraft> {
  protected readonly domain = 'purchasing/today';
  protected readonly loader = inject(PurchaseOrderLoader);
  protected readonly repository = inject(PurchaseOrderRepository);
  protected override readonly moves = ['approved', 'cancelled'] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
