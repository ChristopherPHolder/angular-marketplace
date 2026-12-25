import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** Understanding where company money goes. */
@Service()
export class SpendAnalysisStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'sourcing/spend-analysis';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}
