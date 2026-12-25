import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Contract, ContractDraft } from '@marketplace/entities/contract/model';
import {
  ContractLoader,
  ContractRepository,
} from '@marketplace/entities/contract/data-access';
import { QuoteLoader } from '@marketplace/entities/quote/data-access';

/** Contracts that come up for renewal. */
@Service()
export class RenewalsStore extends KindStore<Contract, ContractDraft> {
  protected readonly domain = 'quoting/renewals';
  protected readonly loader = inject(ContractLoader);
  protected readonly repository = inject(ContractRepository);
  protected override readonly moves = ['ended'] as const;
  readonly quotes = moreOf(QuoteLoader);
  readonly quote = oneOf(QuoteLoader);
}
