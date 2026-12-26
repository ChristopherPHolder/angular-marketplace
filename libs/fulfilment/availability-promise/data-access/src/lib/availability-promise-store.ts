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
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** What we can promise to whom, and by when. */
@Service()
export class AvailabilityPromiseStore extends KindStore<
  StockItem,
  StockItemDraft
> {
  protected readonly domain = 'fulfilment/availability-promise';
  protected readonly loader = inject(StockItemLoader);
  protected readonly repository = inject(StockItemRepository);
  protected override readonly moves = [
    'checking',
    'available',
    'blocked',
  ] as const;
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}
