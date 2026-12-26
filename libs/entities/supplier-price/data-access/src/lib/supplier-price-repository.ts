import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  SupplierPrice,
  SupplierPriceDraft,
  SUPPLIER_PRICE_KIND,
} from '@marketplace/entities/supplier-price/model';

/** The supplier prices of the current market, from our own backend. */
@Service()
export class SupplierPriceRepository extends KindRepository<
  SupplierPrice,
  SupplierPriceDraft
> {
  readonly kind = SUPPLIER_PRICE_KIND;
}
