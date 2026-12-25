import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Supplier, SupplierDraft } from '@marketplace/entities/supplier/model';
import {
  SupplierLoader,
  SupplierRepository,
} from '@marketplace/entities/supplier/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Goods the supplier sends straight to the buyer. */
@Service()
export class DropshipStore extends KindStore<Supplier, SupplierDraft> {
  protected readonly domain = 'fulfilment/dropship';
  protected readonly loader = inject(SupplierLoader);
  protected readonly repository = inject(SupplierRepository);
  protected override readonly moves = [
    'approved',
    'paused',
    'blocked',
  ] as const;
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}
