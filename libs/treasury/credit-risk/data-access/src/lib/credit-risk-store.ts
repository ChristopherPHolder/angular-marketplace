import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** How far we trust customers to pay later. */
@Service()
export class CreditRiskStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'treasury/credit-risk';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
