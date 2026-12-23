import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  PurchaseOrderLoader,
  PurchaseOrderRepository,
} from '@marketplace/entities/purchase-order/data-access';
import {
  PurchaseOrder,
  PurchaseOrderDraft,
  PurchaseOrderStatus,
  nextPurchaseOrderStatuses,
} from '@marketplace/entities/purchase-order/model';
import { PurchaseOrdersStore } from '@marketplace/purchasing/purchase-orders/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PurchaseOrderStatus>[] = [
  { value: 'approved', label: 'Approve' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** Orders that need a second pair of eyes. */
@Service()
export class ApprovalsStore {
  private readonly purchaseOrdersLoader = inject(PurchaseOrderLoader);
  private readonly repository = inject(PurchaseOrderRepository);
  private readonly notifications = inject(Notifications);
  private readonly purchaseOrdersStore = inject(PurchaseOrdersStore);
  private readonly version = signal(0);

  /** Purchase orders, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<PurchaseOrder> | undefined> {
    const found = this.purchaseOrdersLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('budget.exceeded')();
    });
  }

  one(id: () => string | undefined): ResourceRef<PurchaseOrder | undefined> {
    return this.purchaseOrdersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(
    purchaseOrder: PurchaseOrder,
  ): readonly NextStep<PurchaseOrderStatus>[] {
    const next = nextPurchaseOrderStatuses(purchaseOrder);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    purchaseOrder: PurchaseOrder,
    status: PurchaseOrderStatus,
  ): Promise<PurchaseOrder> {
    const moved = await this.repository.change(purchaseOrder.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: PurchaseOrderDraft): Promise<PurchaseOrder> {
    const purchaseOrder = await this.repository.create(draft);
    this.refresh();
    return purchaseOrder;
  }

  async change(
    id: string,
    changes: Partial<PurchaseOrderDraft>,
  ): Promise<PurchaseOrder> {
    const purchaseOrder = await this.repository.change(id, changes);
    this.refresh();
    return purchaseOrder;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.purchaseOrdersStore.refresh();
  }
}
