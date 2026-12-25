import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { SuppliersStore } from '@marketplace/purchasing/suppliers/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** When a supplier lets you down. */
@Service()
export class ComplaintsStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'purchasing/complaints';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = ['open', 'solved', 'closed'] as const;
  protected override readonly leavesTracesIn = [inject(SuppliersStore)];
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}
