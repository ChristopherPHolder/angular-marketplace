import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { WebhookDeliveryRepository } from '@marketplace/entities/webhook-delivery/data-access';
import {
  WebhookDelivery,
  WebhookDeliveryDraft,
  canWebhookDeliveryBecome,
  selectWebhookDeliveries,
} from '@marketplace/entities/webhook-delivery/model';
import { webhookDeliveryMother } from './webhook-delivery.mother';

/**
 * Keeps messages in memory and really lists, finds and changes them.
 * Tell it what there is with `setWebhookDeliveries()`.
 */
@Service({ autoProvided: false })
export class WebhookDeliveryRepositoryFake
  implements Pick<WebhookDeliveryRepository, keyof WebhookDeliveryRepository>
{
  private items: readonly WebhookDelivery[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setWebhookDeliveries(items: readonly WebhookDelivery[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getWebhookDeliveries(): readonly WebhookDelivery[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<WebhookDelivery>> {
    this.check();
    return selectWebhookDeliveries(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly WebhookDelivery[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<WebhookDelivery> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no message ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: WebhookDeliveryDraft): Promise<WebhookDelivery> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = webhookDeliveryMother.build({
      status: 'waiting',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<WebhookDeliveryDraft>,
  ): Promise<WebhookDelivery> {
    const before = await this.get(id);
    if (changes.status && !canWebhookDeliveryBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideWebhookDeliveryRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    WebhookDeliveryRepositoryFake,
    {
      provide: WebhookDeliveryRepository,
      useExisting: WebhookDeliveryRepositoryFake,
    },
  ]);
}
