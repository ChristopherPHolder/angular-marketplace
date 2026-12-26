import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Contract, ContractDraft } from '@marketplace/entities/contract/model';
import {
  ContractLoader,
  ContractRepository,
} from '@marketplace/entities/contract/data-access';
import { LedgerEntryLoader } from '@marketplace/entities/ledger-entry/data-access';

/** Money borrowed and on what terms. */
@Service()
export class LoansStore extends KindStore<Contract, ContractDraft> {
  protected readonly domain = 'treasury/loans';
  protected readonly loader = inject(ContractLoader);
  protected readonly repository = inject(ContractRepository);
  protected override readonly moves = ['signed', 'ended'] as const;
  readonly ledgerEntries = moreOf(LedgerEntryLoader);
  readonly ledgerEntry = oneOf(LedgerEntryLoader);
}
