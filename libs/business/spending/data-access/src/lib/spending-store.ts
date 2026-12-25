import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { CostCentersStore } from '@marketplace/business/cost-centers/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** Where the money of a company goes. */
@Service()
export class SpendingStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'business/spending';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  protected override readonly leavesTracesIn = [inject(CostCentersStore)];
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
