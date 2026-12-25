import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { NotificationLoader } from '@marketplace/entities/notification/data-access';

/** Warnings when a figure moves. */
@Service()
export class AlertsOnDataStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'reporting/alerts-on-data';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly notifications = moreOf(NotificationLoader);
  readonly notification = oneOf(NotificationLoader);
}
