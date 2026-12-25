import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** How long goods take to arrive. */
@Service()
export class LeadTimesStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'planning/lead-times';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}
