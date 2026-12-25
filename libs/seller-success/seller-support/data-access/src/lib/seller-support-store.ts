import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** Help from the people who run the market. */
@Service()
export class SellerSupportStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'seller-success/seller-support';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = ['solved', 'closed'] as const;
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
