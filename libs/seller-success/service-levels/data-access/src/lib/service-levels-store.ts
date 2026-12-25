import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Shipping and answering on time. */
@Service()
export class ServiceLevelsStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'seller-success/service-levels';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}
