import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { PurchaseOrderRepository } from '@marketplace/entities/purchase-order/data-access';
import {
  PurchaseOrder,
  PurchaseOrderDraft,
  canPurchaseOrderBecome,
  selectPurchaseOrders,
} from '@marketplace/entities/purchase-order/model';
import { purchaseOrderMother } from './purchase-order.mother';

/**
 * Keeps purchase orders in memory and really lists, finds and changes them.
 * Tell it what there is with `setPurchaseOrders()`.
 */
@Service({ autoProvided: false })
export class PurchaseOrderRepositoryFake
  implements Pick<PurchaseOrderRepository, keyof PurchaseOrderRepository>
{
  private items: readonly PurchaseOrder[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setPurchaseOrders(items: readonly PurchaseOrder[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getPurchaseOrders(): readonly PurchaseOrder[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<PurchaseOrder>> {
    this.check();
    return selectPurchaseOrders(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly PurchaseOrder[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<PurchaseOrder> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no purchase order ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: PurchaseOrderDraft): Promise<PurchaseOrder> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = purchaseOrderMother.build({
      status: 'draft',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<PurchaseOrderDraft>,
  ): Promise<PurchaseOrder> {
    const before = await this.get(id);
    if (changes.status && !canPurchaseOrderBecome(before, changes.status)) {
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

export function providePurchaseOrderRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    PurchaseOrderRepositoryFake,
    {
      provide: PurchaseOrderRepository,
      useExisting: PurchaseOrderRepositoryFake,
    },
  ]);
}
