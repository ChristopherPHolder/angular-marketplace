import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Requisition,
  RequisitionDraft,
} from '@marketplace/entities/requisition/model';
import {
  RequisitionLoader,
  RequisitionRepository,
} from '@marketplace/entities/requisition/data-access';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';

/** Bulbs, soap and spare parts. */
@Service()
export class SpareSuppliesStore extends KindStore<
  Requisition,
  RequisitionDraft
> {
  protected readonly domain = 'facilities/spare-supplies';
  protected readonly loader = inject(RequisitionLoader);
  protected readonly repository = inject(RequisitionRepository);
  protected override readonly moves = [
    'approved',
    'rejected',
    'ordered',
    'cancelled',
  ] as const;
  readonly stockItems = moreOf(StockItemLoader);
  readonly stockItem = oneOf(StockItemLoader);
}
