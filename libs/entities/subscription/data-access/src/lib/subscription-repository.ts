import { Service, inject } from '@angular/core';
import {
  ApiClient,
  ApiError,
  ListRequest,
  Page,
  toQueryParams,
  withEmptied,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import type { SubscriptionSource } from '@marketplace/entities/subscription/contract';
import {
  Subscription,
  SubscriptionDraft,
  readSubscription,
} from '@marketplace/entities/subscription/model';

/** So many ids still fit in one address. */
const IDS_AT_ONCE = 50;

/** The subscriptions of the current market, from our own backend. */
@Service()
export class SubscriptionRepository implements SubscriptionSource {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  async list(request: ListRequest = {}): Promise<Page<Subscription>> {
    const page = await this.api.get<Page<unknown>>(
      this.path(),
      toQueryParams(request),
    );
    return { ...page, items: readAll(page.items) };
  }

  async find(ids: readonly string[]): Promise<readonly Subscription[]> {
    const wanted = [...new Set(ids)];
    const parts = Array.from(
      { length: Math.ceil(wanted.length / IDS_AT_ONCE) },
      (_, index) =>
        wanted.slice(index * IDS_AT_ONCE, (index + 1) * IDS_AT_ONCE),
    );
    const answers = await Promise.all(
      parts.map((part) =>
        this.api.get<Page<unknown>>(this.path(), { ids: part.join() }),
      ),
    );
    const found = new Map(
      answers
        .flatMap(({ items }) => readAll(items))
        .map((one) => [one.id, one]),
    );
    return ids.map((id) => found.get(id)).filter((one) => one !== undefined);
  }

  /** The one with this id. Rejects when there is none. */
  async get(id: string): Promise<Subscription> {
    return readOne(await this.api.get<unknown>(this.path(id)));
  }

  async create(draft: SubscriptionDraft): Promise<Subscription> {
    return readOne(await this.api.post<unknown>(this.path(), draft));
  }

  async change(
    id: string,
    changes: Partial<SubscriptionDraft>,
  ): Promise<Subscription> {
    return readOne(
      await this.api.put<unknown>(this.path(id), withEmptied(changes)),
    );
  }

  remove(id: string): Promise<void> {
    return this.api.delete(this.path(id));
  }

  private path(id?: string): string {
    const all = `markets/${this.market.configuration().market}/subscriptions`;
    return id === undefined ? all : `${all}/${encodeURIComponent(id)}`;
  }
}

/** What isn't complete is left out, so one broken entry doesn't take the list with it. */
function readAll(items: readonly unknown[]): readonly Subscription[] {
  return items.map(readSubscription).filter((one) => one !== undefined);
}

function readOne(value: unknown): Subscription {
  const subscription = readSubscription(value);
  if (!subscription) throw new ApiError(502, 'The answer made no sense');
  return subscription;
}
