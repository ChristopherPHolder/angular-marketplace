import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import { WebhookDeliveryLoader } from '@marketplace/entities/webhook-delivery/data-access';
import { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';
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

/** Telling other programs what happened. */
@Service()
export class WebhooksStore {
  private readonly webhooksLoader = inject(WebhookLoader);
  private readonly webhookDeliveriesLoader = inject(WebhookDeliveryLoader);
  private readonly repository = inject(WebhookRepository);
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

  webhookDeliveries(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<WebhookDelivery> | undefined> {
    return this.webhookDeliveriesLoader.list(request);
  }

  webhookDelivery(
    id: () => string | undefined,
  ): ResourceRef<WebhookDelivery | undefined> {
    return this.webhookDeliveriesLoader.one(id);
  }
}
