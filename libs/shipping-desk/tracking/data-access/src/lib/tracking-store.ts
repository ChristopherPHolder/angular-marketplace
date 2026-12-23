import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NextStep } from '@marketplace/core/processes/util';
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
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<NotificationStatus>[] = [
  { value: 'read', label: 'Mark as read' },
  { value: 'archived', label: 'Archive' },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Following parcels and telling people. */
@Service()
export class TrackingStore {
  private readonly notificationsLoader = inject(NotificationLoader);
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly repository = inject(NotificationRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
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

  async add(draft: NotificationDraft): Promise<Notification> {
    const notification = await this.repository.create(draft);
    this.refresh();
    return notification;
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  shipments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shipment> | undefined> {
    return this.shipmentsLoader.list(request);
  }

  shipment(id: () => string | undefined): ResourceRef<Shipment | undefined> {
    return this.shipmentsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `report-a-tracking-fault`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `shipping-desk/tracking/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
