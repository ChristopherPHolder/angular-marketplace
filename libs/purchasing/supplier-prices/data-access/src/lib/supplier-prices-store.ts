import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  SupplierPrice,
  SupplierPriceDraft,
} from '@marketplace/entities/supplier-price/model';
import {
  SupplierPriceLoader,
  SupplierPriceRepository,
} from '@marketplace/entities/supplier-price/data-access';
import { SuppliersStore } from '@marketplace/purchasing/suppliers/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** What suppliers ask. */
@Service()
export class SupplierPricesStore extends KindStore<
  SupplierPrice,
  SupplierPriceDraft
> {
  protected readonly domain = 'purchasing/supplier-prices';
  protected readonly loader = inject(SupplierPriceLoader);
  protected readonly repository = inject(SupplierPriceRepository);
  protected override readonly moves = ['agreed', 'ended'] as const;
  protected override readonly leavesTracesIn = [inject(SuppliersStore)];
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}
