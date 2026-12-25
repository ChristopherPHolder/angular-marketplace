import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Supplier, SupplierDraft } from '@marketplace/entities/supplier/model';
import {
  SupplierLoader,
  SupplierRepository,
} from '@marketplace/entities/supplier/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Changes to supplier records that need checking. */
@Service()
export class SupplierChangesStore extends KindStore<Supplier, SupplierDraft> {
  protected readonly domain = 'sourcing/supplier-changes';
  protected readonly loader = inject(SupplierLoader);
  protected readonly repository = inject(SupplierRepository);
  protected override readonly moves = [
    'approved',
    'paused',
    'blocked',
  ] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
