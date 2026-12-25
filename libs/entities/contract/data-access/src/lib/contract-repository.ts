import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Contract,
  ContractDraft,
  CONTRACT_KIND,
} from '@marketplace/entities/contract/model';

/** The contracts of the current market, from our own backend. */
@Service()
export class ContractRepository extends KindRepository<
  Contract,
  ContractDraft
> {
  readonly kind = CONTRACT_KIND;
}
