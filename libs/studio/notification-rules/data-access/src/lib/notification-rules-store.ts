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
import {
  NotificationLoader,
  NotificationRepository,
} from '@marketplace/entities/notification/data-access';
import {
  Notification,
  NotificationDraft,
} from '@marketplace/entities/notification/model';
import { MarketsStore } from '@marketplace/studio/markets/data-access';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Which event tells whom. */
@Service()
export class NotificationRulesStore {
  private readonly notificationsLoader = inject(NotificationLoader);
  private readonly repository = inject(NotificationRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly marketsStore = inject(MarketsStore);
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `call-back`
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
        kind: `studio/notification-rules/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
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
    return `markets/${market}/settings/studio/notification-rules/${page}`;
  }
}
