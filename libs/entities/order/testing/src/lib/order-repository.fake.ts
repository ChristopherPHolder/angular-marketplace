import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { OrderRepository } from '@marketplace/entities/order/data-access';
import {
  Order,
  OrderDraft,
  canOrderBecome,
  selectOrders,
} from '@marketplace/entities/order/model';
import { orderMother } from './order.mother';

/**
 * Keeps orders in memory and really lists, finds and changes them.
 * Tell it what there is with `setOrders()`.
 */
@Service({ autoProvided: false })
export class OrderRepositoryFake
  implements Pick<OrderRepository, keyof OrderRepository>
{
  private items: readonly Order[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setOrders(items: readonly Order[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getOrders(): readonly Order[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Order>> {
    this.check();
    return selectOrders(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Order[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Order> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no order ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: OrderDraft): Promise<Order> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = orderMother.build({ status: 'placed', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<OrderDraft>): Promise<Order> {
    const before = await this.get(id);
    if (changes.status && !canOrderBecome(before, changes.status)) {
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

export function provideOrderRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    OrderRepositoryFake,
    { provide: OrderRepository, useExisting: OrderRepositoryFake },
  ]);
}
