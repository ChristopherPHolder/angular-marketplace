import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Contract } from '@marketplace/entities/contract/model';
import { ContractRepository } from './contract-repository';

/** Loads contracts for a page, and follows what is asked for. */
@Service()
export class ContractLoader extends KindLoader<Contract> {
  protected readonly repository = inject(ContractRepository);
}
