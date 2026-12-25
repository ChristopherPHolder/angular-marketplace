import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { SupplierPriceLoader } from '@marketplace/entities/supplier-price/data-access';

/** What products cost you, the base of every margin. */
@Service()
export class CostInputsStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'contract-pricing/cost-inputs';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  protected override readonly moves = ['approved', 'retired'] as const;
  readonly supplierPrices = moreOf(SupplierPriceLoader);
  readonly supplierPrice = oneOf(SupplierPriceLoader);
}
