import { inject } from '@angular/core';
import {
  ApiClient,
  ApiError,
  DataSource,
  ListRequest,
  Page,
  toQueryParams,
  withEmptied,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Kind, Thing } from '@marketplace/core/kinds/util';

/** So many ids still fit in one address. */
const IDS_AT_ONCE = 50;

/**
 * Everything of one kind in the current market, from our own backend:
 *
 * ```ts
 * @Service()
 * export class OrderRepository extends KindRepository<Order, OrderDraft> {
 *   readonly kind = ORDER_KIND;
 * }
 * ```
 */
export abstract class KindRepository<T extends Thing, Draft>
  implements DataSource<T, Draft>
{
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  abstract readonly kind: Kind<T>;

  async list(request: ListRequest = {}): Promise<Page<T>> {
    const page = await this.api.get<Page<unknown>>(
      this.path(),
      toQueryParams(request),
    );
    return { ...page, items: this.readAll(page.items) };
  }

  async find(ids: readonly string[]): Promise<readonly T[]> {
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
        .flatMap(({ items }) => this.readAll(items))
        .map((one) => [one.id, one]),
    );
    return ids.map((id) => found.get(id)).filter((one) => one !== undefined);
  }

  /** The one with this id. Rejects when there is none. */
  async get(id: string): Promise<T> {
    return this.readOne(await this.api.get<unknown>(this.path(id)));
  }

  async create(draft: Draft): Promise<T> {
    return this.readOne(await this.api.post<unknown>(this.path(), draft));
  }

  async change(id: string, changes: Partial<Draft>): Promise<T> {
    return this.readOne(
      await this.api.put<unknown>(this.path(id), withEmptied(changes)),
    );
  }

  remove(id: string): Promise<void> {
    return this.api.delete(this.path(id));
  }

  private path(id?: string): string {
    const all = `markets/${this.market.configuration().market}/${this.kind.plural}`;
    return id === undefined ? all : `${all}/${encodeURIComponent(id)}`;
  }

  /** What isn't complete is left out, so one broken entry doesn't take the list with it. */
  private readAll(items: readonly unknown[]): readonly T[] {
    return items.map(this.kind.read).filter((one) => one !== undefined);
  }

  private readOne(value: unknown): T {
    const one = this.kind.read(value);
    if (!one) throw new ApiError(502, 'The answer made no sense');
    return one;
  }
}
