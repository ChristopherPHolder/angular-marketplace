import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Consignment,
  ConsignmentDraft,
} from '@marketplace/entities/consignment/model';
import {
  ConsignmentLoader,
  ConsignmentRepository,
} from '@marketplace/entities/consignment/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Goods that sit with dealers but are still ours. */
@Service()
export class ConsignedStockStore extends KindStore<
  Consignment,
  ConsignmentDraft
> {
  protected readonly domain = 'wholesale/consigned-stock';
  protected readonly loader = inject(ConsignmentLoader);
  protected readonly repository = inject(ConsignmentRepository);
  protected override readonly moves = [
    'accepted',
    'listed',
    'returned',
    'sold',
  ] as const;
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
