import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { SupplierPrice } from '@marketplace/entities/supplier-price/model';
import { SupplierPriceRepository } from './supplier-price-repository';

/** Loads supplier prices for a page, and follows what is asked for. */
@Service()
export class SupplierPriceLoader extends KindLoader<SupplierPrice> {
  protected readonly repository = inject(SupplierPriceRepository);
}
