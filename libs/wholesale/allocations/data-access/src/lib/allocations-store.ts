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
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Who gets how much when there isn't enough. */
@Service()
export class AllocationsStore extends KindStore<StockItem, StockItemDraft> {
  protected readonly domain = 'wholesale/allocations';
  protected readonly loader = inject(StockItemLoader);
  protected readonly repository = inject(StockItemRepository);
  protected override readonly moves = ['blocked'] as const;
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
