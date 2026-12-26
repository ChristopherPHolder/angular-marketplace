import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Contract, ContractDraft } from '@marketplace/entities/contract/model';
import {
  ContractLoader,
  ContractRepository,
} from '@marketplace/entities/contract/data-access';
import { PayoutLoader } from '@marketplace/entities/payout/data-access';

/** Money paid back when targets are reached. */
@Service()
export class RebatesStore extends KindStore<Contract, ContractDraft> {
  protected readonly domain = 'contract-pricing/rebates';
  protected readonly loader = inject(ContractLoader);
  protected readonly repository = inject(ContractRepository);
  protected override readonly moves = ['ended'] as const;
  readonly payouts = moreOf(PayoutLoader);
  readonly payout = oneOf(PayoutLoader);
}
