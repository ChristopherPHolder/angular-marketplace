import {
  ResourceRef,
  Service,
  inject,
  resource,
  untracked,
} from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Page, reloadOn, wholeList } from '@marketplace/core/api/util';
import { ClaimLoader } from '@marketplace/entities/claim/data-access';
import { Claim } from '@marketplace/entities/claim/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import {
  Order,
  OrderDraft,
  OrderStatus,
} from '@marketplace/entities/order/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';

/** Busier sellers look at the reports of insights. */
const MOST_TO_COUNT = 1000;

/** What a seller sold. */
@Service()
export class SalesStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'selling/sales';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = [
    'preparing',
    'ready',
    'shipped',
    'cancelled',
  ] as const;
  protected override readonly always = { side: 'selling' } as const;
  protected override readonly hears = ['order.placed', 'order.cancelled'];
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly claimsLoader = inject(ClaimLoader);

  /** What a seller can make of it now. */
  nextOf(order: Order): readonly OrderStatus[] {
    return this.steps(order).map(({ value }) => value);
  }

  /** Everything sold from this day on, such as `2026-05-01`, to count with. */
  since(day: () => string): ResourceRef<readonly Order[] | undefined> {
    const { market } = this.marketStore.configuration();
    const found = resource({
      id: `sales:${market}:${untracked(day)}`,
      params: day,
      loader: ({ params: from }) =>
        wholeList(
          (asked) =>
            this.repository.list({
              ...asked,
              side: 'selling',
              sort: '-placedAt',
              filters: { placedAt: `${from}..` },
            }),
          MOST_TO_COUNT,
        ),
    });
    return reloadOn(found, () => {
      this.version();
      this.notifier.about('order.placed')();
    });
  }

  /** What is on its way for one sale, and what came back. */
  parcels(
    orderId: () => string | undefined,
  ): ResourceRef<Page<Shipment> | undefined> {
    return this.shipmentsLoader.list(() => {
      const id = orderId();
      return id ? { side: 'selling', filters: { orderId: id } } : undefined;
    });
  }

  /** What its buyer isn’t happy with. */
  problems(
    orderId: () => string | undefined,
  ): ResourceRef<Page<Claim> | undefined> {
    return this.claimsLoader.list(() => {
      const id = orderId();
      return id ? { side: 'selling', filters: { orderId: id } } : undefined;
    });
  }
}
