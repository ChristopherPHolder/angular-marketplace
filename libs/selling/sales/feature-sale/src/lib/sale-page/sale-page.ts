import {
  Component,
  ElementRef,
  computed,
  inject,
  linkedSignal,
  viewChild,
} from '@angular/core';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { PackingSlip } from '@marketplace/core/documents/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindCard, KindLabel } from '@marketplace/core/kinds/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Modules } from '@marketplace/core/modules/util';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps, StatusWay } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CLAIM_KIND } from '@marketplace/entities/claim/model';
import {
  ORDER_KIND,
  ORDER_STATUSES,
  OrderStatus,
} from '@marketplace/entities/order/model';
import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';
import { Due } from '@marketplace/selling/parts/ui';
import { SalesStore } from '@marketplace/selling/sales/data-access';
import {
  packingPaper,
  saleSteps,
  saleWay,
  sendBy,
} from '@marketplace/selling/sales/util';
import { SaleAbout } from '../sale-about/sale-about';
import { SaleLine } from '../sale-line/sale-line';
import { SaleMoney } from '../sale-money/sale-money';

/** One sale from “paid” to “arrived”: pack it, send it, and see its money. */
@Component({
  selector: 'selling-sale-page',
  imports: [
    Alert,
    Button,
    Due,
    Icon,
    KindCard,
    KindLabel,
    Link,
    LoadFailure,
    LoadingState,
    MarketLink,
    NextSteps,
    PackingSlip,
    PageLayout,
    SaleAbout,
    SaleLine,
    SaleMoney,
    Slot,
    StatusWay,
    TextPipe,
  ],
  templateUrl: './sale-page.html',
  styleUrl: './sale-page.scss',
})
export class SalePage {
  protected readonly claimKind = CLAIM_KIND;
  protected readonly orderKind = ORDER_KIND;
  protected readonly shipmentViews = SHIPMENT_VIEWS;
  private readonly store = inject(SalesStore);
  private readonly permissions = inject(Permissions);
  private readonly modules = inject(Modules);
  private readonly printer = inject(DocumentPrinter);
  private readonly texts = inject(Texts);
  private readonly slip = viewChild(PackingSlip, { read: ElementRef });

  protected readonly id = injectRouteId();
  protected readonly order = this.store.one(this.id);
  private readonly allParcels = this.store.parcels(this.id);
  private readonly allProblems = this.store.problems(this.id);
  protected readonly parcels = computed(() =>
    this.allParcels.hasValue() ? this.allParcels.value().items : [],
  );
  protected readonly problems = computed(() =>
    this.allProblems.hasValue() ? this.allProblems.value().items : [],
  );

  private readonly found = computed(() =>
    this.order.hasValue() ? this.order.value() : undefined,
  );
  protected readonly by = computed(() => {
    const order = this.found();
    return order && sendBy(order);
  });
  protected readonly way = computed(() => {
    const order = this.found();
    return order ? saleWay(order) : [];
  });
  protected readonly steps = computed(() => {
    const order = this.found();
    return order && this.permissions.can('selling.sales.manage')
      ? saleSteps(order, this.store.nextOf(order))
      : [];
  });
  protected readonly paper = computed(() => {
    const order = this.found();
    return order && packingPaper(order);
  });
  protected readonly canLabel = computed(
    () =>
      this.modules.isOn('selling/shipping') &&
      this.found()?.status === 'preparing' &&
      this.found()?.deliveryMode !== 'pickup',
  );
  protected readonly canDecide = computed(() =>
    this.modules.isOn('selling/returns-received'),
  );
  protected readonly arrivedAt = computed(() =>
    this.parcels()
      .filter(({ direction, status }) =>
        direction === 'outbound' ? status === 'delivered' : false,
      )
      .flatMap(({ events }) => events)
      .map(({ at }) => at)
      .toSorted()
      .at(-1),
  );

  protected readonly isPacking = computed(
    () => this.found()?.status === 'preparing',
  );
  /** Which lines are in the box already. Starts again with another sale. */
  protected readonly packed = linkedSignal<string, ReadonlySet<number>>({
    source: this.id,
    computation: () => new Set<number>(),
  });

  protected readonly statuses = ORDER_STATUSES;
  protected readonly work = new Attempt();

  constructor() {
    describePage(() => {
      const order = this.found();
      return {
        title: order ? ORDER_KIND.titleOf(order) : 'Sale',
        isPrivate: true,
      };
    });
  }

  protected pack(index: number, isPacked: boolean): void {
    this.packed.update((packed) => {
      const next = new Set(packed);
      if (isPacked) next.add(index);
      else next.delete(index);
      return next;
    });
  }

  protected move(status: OrderStatus): Promise<boolean> {
    return this.work.run(async () => {
      const order = this.found();
      if (order) this.order.set(await this.store.move(order, status));
    });
  }

  protected print(): void {
    const slip = this.slip()?.nativeElement;
    const number = this.found()?.number ?? '';
    if (slip)
      this.printer.print(
        slip,
        this.texts.text('Packing slip {number}', { number }),
      );
  }
}
