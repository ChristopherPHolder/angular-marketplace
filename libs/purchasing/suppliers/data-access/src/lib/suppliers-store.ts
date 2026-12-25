import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Supplier, SupplierDraft } from '@marketplace/entities/supplier/model';
import {
  SupplierLoader,
  SupplierRepository,
} from '@marketplace/entities/supplier/data-access';

/** Who you buy from. */
@Service()
export class SuppliersStore extends KindStore<Supplier, SupplierDraft> {
  protected readonly domain = 'purchasing/suppliers';
  protected readonly loader = inject(SupplierLoader);
  protected readonly repository = inject(SupplierRepository);
  protected override readonly moves = [
    'approved',
    'paused',
    'blocked',
  ] as const;
}
