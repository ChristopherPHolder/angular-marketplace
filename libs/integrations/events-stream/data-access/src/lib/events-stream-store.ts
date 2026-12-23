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
import { NotificationLoader } from '@marketplace/entities/notification/data-access';
import { Notification } from '@marketplace/entities/notification/model';
import {
  WebhookLoader,
  WebhookRepository,
} from '@marketplace/entities/webhook/data-access';
import {
  Webhook,
  WebhookDraft,
  WebhookStatus,
  nextWebhookStatuses,
} from '@marketplace/entities/webhook/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<WebhookStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'paused', label: 'Pause' },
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

/** Telling other systems when something happens. */
@Service()
export class EventsStreamStore {
  private readonly webhooksLoader = inject(WebhookLoader);
  private readonly notificationsLoader = inject(NotificationLoader);
  private readonly repository = inject(WebhookRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Webhooks, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Webhook> | undefined> {
    const found = this.webhooksLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Webhook | undefined> {
    return this.webhooksLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'active' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(webhook: Webhook): readonly NextStep<WebhookStatus>[] {
    const next = nextWebhookStatuses(webhook);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(webhook: Webhook, status: WebhookStatus): Promise<Webhook> {
    const moved = await this.repository.change(webhook.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: WebhookDraft): Promise<Webhook> {
    const webhook = await this.repository.create(draft);
    this.refresh();
    return webhook;
  }

  async change(id: string, changes: Partial<WebhookDraft>): Promise<Webhook> {
    const webhook = await this.repository.change(id, changes);
    this.refresh();
    return webhook;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  notifications(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Notification> | undefined> {
    return this.notificationsLoader.list(request);
  }

  notification(
    id: () => string | undefined,
  ): ResourceRef<Notification | undefined> {
    return this.notificationsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `filter-a-subscription`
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
        kind: `integrations/events-stream/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
