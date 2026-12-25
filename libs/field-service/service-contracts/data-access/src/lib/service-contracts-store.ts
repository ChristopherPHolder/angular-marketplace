import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Contract, ContractDraft } from '@marketplace/entities/contract/model';
import {
  ContractLoader,
  ContractRepository,
} from '@marketplace/entities/contract/data-access';
import { PlanLoader } from '@marketplace/entities/plan/data-access';

/** Ongoing care for a yearly fee. */
@Service()
export class ServiceContractsStore extends KindStore<Contract, ContractDraft> {
  protected readonly domain = 'field-service/service-contracts';
  protected readonly loader = inject(ContractLoader);
  protected readonly repository = inject(ContractRepository);
  protected override readonly moves = ['signed', 'ended', 'cancelled'] as const;
  readonly plans = moreOf(PlanLoader);
  readonly chosenPlan = oneOf(PlanLoader);
}
