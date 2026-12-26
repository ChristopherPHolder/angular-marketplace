import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Contract, ContractDraft } from '@marketplace/entities/contract/model';
import {
  ContractLoader,
  ContractRepository,
} from '@marketplace/entities/contract/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** Projects that lower what the company pays. */
@Service()
export class SavingsStore extends KindStore<Contract, ContractDraft> {
  protected readonly domain = 'procurement/savings';
  protected readonly loader = inject(ContractLoader);
  protected readonly repository = inject(ContractRepository);
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
