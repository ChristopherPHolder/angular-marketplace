import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** Sellers who need a serious word. */
@Service()
export class InterventionsStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'seller-relations/interventions';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = [
    'open',
    'waiting',
    'solved',
    'closed',
  ] as const;
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
