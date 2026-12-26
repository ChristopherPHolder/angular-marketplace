import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Supplier, SupplierDraft } from '@marketplace/entities/supplier/model';
import {
  SupplierLoader,
  SupplierRepository,
} from '@marketplace/entities/supplier/data-access';
import { ContractLoader } from '@marketplace/entities/contract/data-access';

/** Outside firms working on projects. */
@Service()
export class VendorsOnProjectsStore extends KindStore<Supplier, SupplierDraft> {
  protected readonly domain = 'projects/vendors-on-projects';
  protected readonly loader = inject(SupplierLoader);
  protected readonly repository = inject(SupplierRepository);
  protected override readonly moves = [
    'approved',
    'paused',
    'blocked',
  ] as const;
  readonly contracts = moreOf(ContractLoader);
  readonly contract = oneOf(ContractLoader);
}
