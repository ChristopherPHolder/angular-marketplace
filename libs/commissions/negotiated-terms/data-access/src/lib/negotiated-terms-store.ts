import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Contract, ContractDraft } from '@marketplace/entities/contract/model';
import {
  ContractLoader,
  ContractRepository,
} from '@marketplace/entities/contract/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** Special agreements with single sellers. */
@Service()
export class NegotiatedTermsStore extends KindStore<Contract, ContractDraft> {
  protected readonly domain = 'commissions/negotiated-terms';
  protected readonly loader = inject(ContractLoader);
  protected readonly repository = inject(ContractRepository);
  protected override readonly moves = [
    'review',
    'signed',
    'ended',
    'cancelled',
  ] as const;
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
