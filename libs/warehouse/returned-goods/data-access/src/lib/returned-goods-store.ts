import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Claim, ClaimDraft } from '@marketplace/entities/claim/model';
import {
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import { StockStore } from '@marketplace/warehouse/stock/data-access';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';

/** Looking at what comes back. */
@Service()
export class ReturnedGoodsStore extends KindStore<Claim, ClaimDraft> {
  protected readonly domain = 'warehouse/returned-goods';
  protected readonly loader = inject(ClaimLoader);
  protected readonly repository = inject(ClaimRepository);
  protected override readonly moves = ['decided'] as const;
  protected override readonly leavesTracesIn = [inject(StockStore)];
  readonly stockItems = moreOf(StockItemLoader);
  readonly stockItem = oneOf(StockItemLoader);
}
