import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import { ApiClient, ListRequest, Page } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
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
import { FiltersStore } from '@marketplace/search/filters/data-access';
import { QueryStore } from '@marketplace/search/query/data-access';

/** What can be done here. Others may do more elsewhere. */
const ALLOWED: readonly NotificationStatus[] = ['read', 'archived'];

/** Searches that go on by themselves. */
@Service()
export class SavedSearchesStore {
  private readonly notificationsLoader = inject(NotificationLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(NotificationRepository);
  private readonly notifications = inject(Notifications);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly query = inject(QueryStore);
  private readonly filters = inject(FiltersStore);
  private readonly version = signal(0);

  /** Notifications, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Notification> | undefined> {
    return this.notificationsLoader.list(() => {
      this.version();
      this.notifications.about('listing.published')();
      const asked = request();
      return asked && { ...asked };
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
  steps(notification: Notification): readonly NotificationStatus[] {
    return nextNotificationStatuses(notification).filter((status) =>
      ALLOWED.includes(status),
    );
  }

  async move(
    notification: Notification,
    status: NotificationStatus,
  ): Promise<Notification> {
    const moved = await this.repository.change(notification.id, { status });
    this.refresh();
    return moved;
  }

  async match(draft: NotificationDraft): Promise<Notification> {
    const created = await this.repository.create(draft);
    this.notifications.push({
      topic: 'search.new-match',
      text: 'New match for your search: {what}',
      values: { what: created.title },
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
    this.query.refresh();
    this.filters.refresh();
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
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
    return `markets/${market}/settings/search/saved-searches/${page}`;
  }
}
