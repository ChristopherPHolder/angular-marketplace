import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Supplier } from '@marketplace/entities/supplier/model';
import { SupplierRepository } from './supplier-repository';

/** Loads suppliers for a page, and follows what is asked for. */
@Service()
export class SupplierLoader extends KindLoader<Supplier> {
  protected readonly repository = inject(SupplierRepository);
}
