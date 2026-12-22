import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { NextStep } from '@marketplace/core/processes/util';
import { Reports } from '@marketplace/core/reporting/data-access';
import { DateRange, MetricReport } from '@marketplace/core/reporting/util';
import { MetricLoader } from '@marketplace/entities/metric/data-access';
import { Metric } from '@marketplace/entities/metric/model';
import {
  NotificationLoader,
  NotificationRepository,
} from '@marketplace/entities/notification/data-access';
import {
  Notification,
  NotificationDraft,
  NotificationStatus,
  nextNotificationStatuses,
} from '@marketplace/entities/notification/model';
import { TrafficStore } from '@marketplace/insights/traffic/data-access';
import { VisibilityStore } from '@marketplace/insights/visibility/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<NotificationStatus>[] = [
  { value: 'read', label: 'Mark as read' },
  { value: 'archived', label: 'Archive' },
];

/** The numbers this is about, the most telling one first. */
export const ALERTS_METRICS = [
  { name: 'alerts', label: 'Alerts', unit: 'number' },
] as const;

/** Being told when a number moves. */
@Service()
export class AlertsStore {
  private readonly notificationsLoader = inject(NotificationLoader);
  private readonly metricsLoader = inject(MetricLoader);
  private readonly repository = inject(NotificationRepository);
  private readonly notifications = inject(Notifications);
  private readonly reports = inject(Reports);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly visibility = inject(VisibilityStore);
  private readonly traffic = inject(TrafficStore);
  private readonly version = signal(0);

  /** Notifications, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Notification> | undefined> {
    const found = this.notificationsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Notification | undefined> {
    return this.notificationsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'unread' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(notification: Notification): readonly NextStep<NotificationStatus>[] {
    const next = nextNotificationStatuses(notification);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    notification: Notification,
    status: NotificationStatus,
  ): Promise<Notification> {
    const moved = await this.repository.change(notification.id, { status });
    this.refresh();
    return moved;
  }

  async raise(draft: NotificationDraft): Promise<Notification> {
    const created = await this.repository.create(draft);
    this.notifications.push({
      topic: 'insight.triggered',
      text: '{what}',
      values: { what: created.title },
      tone: 'warning',
    });
    this.refresh();
    return created;
  }

  async change(
    id: string,
    changes: Partial<NotificationDraft>,
  ): Promise<Notification> {
    const notification = await this.repository.change(id, changes);
    this.refresh();
    return notification;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.visibility.refresh();
    this.traffic.refresh();
  }

  metrics(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Metric> | undefined> {
    return this.metricsLoader.list(request);
  }

  metric(id: () => string | undefined): ResourceRef<Metric | undefined> {
    return this.metricsLoader.one(id);
  }

  /** One number, day by day. Call it where `inject()` works. */
  report(
    name: string,
    range: () => DateRange,
  ): ResourceRef<MetricReport | undefined> {
    return this.reports.metric(name, range);
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/insights/alerts/${page}`;
  }
}
