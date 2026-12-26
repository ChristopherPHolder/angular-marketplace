import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  StockItem,
  StockItemDraft,
} from '@marketplace/entities/stock-item/model';
import {
  StockItemLoader,
  StockItemRepository,
} from '@marketplace/entities/stock-item/data-access';
import { JobsStore } from '@marketplace/repairs/jobs/data-access';
import { RepairLoader } from '@marketplace/entities/repair/data-access';

/** Parts for the workshop. */
@Service()
export class SparePartsStore extends KindStore<StockItem, StockItemDraft> {
  protected readonly domain = 'repairs/spare-parts';
  protected readonly loader = inject(StockItemLoader);
  protected readonly repository = inject(StockItemRepository);
  protected override readonly moves = ['checking', 'blocked'] as const;
  protected override readonly leavesTracesIn = [inject(JobsStore)];
  readonly repairs = moreOf(RepairLoader);
  readonly repair = oneOf(RepairLoader);
}
