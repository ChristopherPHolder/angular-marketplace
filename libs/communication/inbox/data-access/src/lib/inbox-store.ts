import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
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

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<NotificationStatus>[] = [
  { value: 'read', label: 'Mark as read' },
  { value: 'archived', label: 'Archive' },
];

/** What the market has to say. */
@Service()
export class InboxStore {
  private readonly notificationsLoader = inject(NotificationLoader);
  private readonly repository = inject(NotificationRepository);
  private readonly notifications = inject(Notifications);
  private readonly version = signal(0);

  /** Notifications, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Notification> | undefined> {
    const found = this.notificationsLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('auction.outbid')();
      this.notifications.about('question.asked')();
      this.notifications.about('campaign.budget-spent')();
      this.notifications.about('insight.triggered')();
      this.notifications.about('search.new-match')();
      this.notifications.about('session.new-device')();
      this.notifications.about('role.changed')();
      this.notifications.about('support-access.requested')();
      this.notifications.about('source.failed')();
      this.notifications.about('recall.started')();
      this.notifications.about('task.assigned')();
      this.notifications.about('shift.offered')();
      this.notifications.about('repair.finished')();
      this.notifications.about('goodwill.offered')();
      this.notifications.about('article.published')();
      this.notifications.about('contest.won')();
      this.notifications.about('webhook.failed')();
      this.notifications.about('approval.requested')();
      this.notifications.about('show.started')();
    });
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
}
