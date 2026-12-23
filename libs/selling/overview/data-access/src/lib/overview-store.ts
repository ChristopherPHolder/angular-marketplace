import { ResourceRef, Service, Signal, computed, inject } from '@angular/core';
import { Modules } from '@marketplace/core/modules/util';
import { Order } from '@marketplace/entities/order/model';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';
import { OffersReceivedStore } from '@marketplace/selling/offers-received/data-access';
import {
  CountedTask,
  SELLER_TASKS,
  SellerTaskKind,
  openTasks,
} from '@marketplace/selling/overview/util';
import { ReturnsReceivedStore } from '@marketplace/selling/returns-received/data-access';
import { SalesStore } from '@marketplace/selling/sales/data-access';

const DAY = 86_400_000;
/** Today, and the same weekday of four weeks before. */
const DAYS_TO_COMPARE = 29;

/** What a seller sees first, from everything they sell with. */
@Service()
export class OverviewStore {
  private readonly modules = inject(Modules);
  private readonly sales = inject(SalesStore);
  private readonly inventory = inject(InventoryStore);
  private readonly offers = inject(OffersReceivedStore);
  private readonly returns = inject(ReturnsReceivedStore);

  /** What waits for them, or nothing while it is still being counted. */
  tasks(): Signal<readonly CountedTask[] | undefined> {
    const count: Readonly<
      Record<SellerTaskKind, () => Signal<number | undefined>>
    > = {
      pack: () => this.sales.count({ status: 'paid,preparing' }),
      return: () => this.returns.count({ status: 'open,waiting-for-seller' }),
      offer: () => this.offers.count({ status: 'open' }),
      rejected: () => this.inventory.count({ status: 'rejected' }),
      'sold-out': () => this.inventory.count({ status: 'live', quantity: '0' }),
      draft: () => this.inventory.count({ status: 'draft' }),
    };
    const counts = SELLER_TASKS.filter(({ module }) =>
      this.modules.isOn(module),
    ).map(({ kind }) => [kind, count[kind]()] as const);
    return computed(() => {
      const known = counts.map(([kind, amount]) => [kind, amount()] as const);
      if (known.some(([, amount]) => amount === undefined)) return undefined;
      return openTasks(Object.fromEntries(known));
    });
  }

  /** Enough to say whether today is a good day. */
  lately(): ResourceRef<readonly Order[] | undefined> {
    const from = new Date(Date.now() - DAYS_TO_COMPARE * DAY)
      .toISOString()
      .slice(0, 10);
    return this.sales.since(() => from);
  }
}
