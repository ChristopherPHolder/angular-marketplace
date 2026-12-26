import {
  ApiError,
  DataSource,
  ListRequest,
  Page,
} from '@marketplace/core/api/util';
import { Kind, Thing } from '@marketplace/core/kinds/util';
import { Mother } from './believable';

const MOST_ON_A_PAGE = 100;

/**
 * Keeps things of one kind in memory and really lists, finds and changes them.
 * Tell it what there is with `set()`.
 *
 * ```ts
 * @Service({ autoProvided: false })
 * export class OrderRepositoryFake extends KindRepositoryFake<Order, OrderDraft> {
 *   readonly kind = ORDER_KIND;
 *   protected readonly mother = orderMother;
 * }
 * ```
 */
export abstract class KindRepositoryFake<T extends Thing, Draft>
  implements DataSource<T, Draft>
{
  abstract readonly kind: Kind<T>;
  /** What only the backend knows about a new one comes from here. */
  protected abstract readonly mother: Mother<T>;
  private items: readonly T[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  set(items: readonly T[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  all(): readonly T[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<T>> {
    this.check();
    // The server refuses it as well.
    if ((request?.pageSize ?? 0) > MOST_ON_A_PAGE)
      throw new ApiError(400, `At most ${MOST_ON_A_PAGE} on a page`);
    return this.kind.select(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly T[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<T> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no ${this.kind.name} ${id}`);
    return found;
  }

  async create(draft: Draft): Promise<T> {
    this.check();
    const status = this.kind.statuses?.[0].value;
    const created = this.mother.build({
      ...(status && { status }),
      ...draft,
      id: `demo:new-${++this.created}`,
    } as unknown as Partial<T>);
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<Draft>): Promise<T> {
    const before = await this.get(id);
    const { status } = changes as { readonly status?: string };
    if (status && !this.kind.canBecome(before, status)) {
      throw new ApiError(409, `${before.status} can't become ${status}`);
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
