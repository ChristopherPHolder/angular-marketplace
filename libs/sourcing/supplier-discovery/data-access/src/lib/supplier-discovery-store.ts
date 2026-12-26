import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Supplier, SupplierDraft } from '@marketplace/entities/supplier/model';
import {
  SupplierLoader,
  SupplierRepository,
} from '@marketplace/entities/supplier/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Finding companies you do not buy from yet. */
@Service()
export class SupplierDiscoveryStore extends KindStore<Supplier, SupplierDraft> {
  protected readonly domain = 'sourcing/supplier-discovery';
  protected readonly loader = inject(SupplierLoader);
  protected readonly repository = inject(SupplierRepository);
  protected override readonly moves = ['approved', 'blocked'] as const;
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
