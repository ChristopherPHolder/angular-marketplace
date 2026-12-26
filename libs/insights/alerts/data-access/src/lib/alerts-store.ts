import { Service, inject } from '@angular/core';
import {
  ReportStore,
  moreOf,
  oneOf,
} from '@marketplace/core/kinds/data-access';
import {
  Notification,
  NotificationDraft,
} from '@marketplace/entities/notification/model';
import {
  NotificationLoader,
  NotificationRepository,
} from '@marketplace/entities/notification/data-access';
import { VisibilityStore } from '@marketplace/insights/visibility/data-access';
import { TrafficStore } from '@marketplace/insights/traffic/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** The numbers this is about, the most telling one first. */
export const ALERTS_METRICS = [
  { name: 'alerts', label: 'Alerts', unit: 'number' },
] as const;

/** Being told when a number moves. */
@Service()
export class AlertsStore extends ReportStore<Notification, NotificationDraft> {
  protected readonly domain = 'insights/alerts';
  protected readonly loader = inject(NotificationLoader);
  protected readonly repository = inject(NotificationRepository);
  protected override readonly moves = ['read', 'archived'] as const;
  protected override readonly leavesTracesIn = [
    inject(VisibilityStore),
    inject(TrafficStore),
  ];
  protected override readonly tells = [
    {
      on: 'create',
      topic: 'insight.triggered',
      text: '{what}',
      value: 'title',
      tone: 'warning',
    },
  ] as const;
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
