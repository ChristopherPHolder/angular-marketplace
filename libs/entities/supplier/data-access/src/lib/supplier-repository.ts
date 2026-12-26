import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Supplier,
  SupplierDraft,
  SUPPLIER_KIND,
} from '@marketplace/entities/supplier/model';

/** The suppliers of the current market, from our own backend. */
@Service()
export class SupplierRepository extends KindRepository<
  Supplier,
  SupplierDraft
> {
  readonly kind = SUPPLIER_KIND;
}
