import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Contract, ContractDraft } from '@marketplace/entities/contract/model';
import {
  ContractLoader,
  ContractRepository,
} from '@marketplace/entities/contract/data-access';
import { RentalLoader } from '@marketplace/entities/rental/data-access';

/** Rentals that last months, with a contract. */
@Service()
export class LongTermStore extends KindStore<Contract, ContractDraft> {
  protected readonly domain = 'rentals/long-term';
  protected readonly loader = inject(ContractLoader);
  protected readonly repository = inject(ContractRepository);
  protected override readonly moves = ['signed', 'ended', 'cancelled'] as const;
  readonly rentals = moreOf(RentalLoader);
  readonly rental = oneOf(RentalLoader);
}
