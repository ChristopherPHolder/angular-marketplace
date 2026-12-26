import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { KindCard } from '@marketplace/core/kinds/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import {
  MarketLink,
  PageLink,
  PageLinks,
} from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';
import { OverviewStore } from '@marketplace/orders/overview/data-access';
import { WaitingList } from '@marketplace/orders/overview/ui';
import {
  arrivingByDay,
  waitingForYou,
} from '@marketplace/orders/overview/util';
import { ArrivingSoon } from '../arriving-soon/arriving-soon';

const LATEST = 3;

const LINKS: readonly (PageLink & { readonly module: string })[] = [
  {
    module: 'orders/returns',
    path: 'orders/returns',
    label: 'Your returns',
    hint: 'Send something back, or see how far it is.',
  },
  {
    module: 'orders/claims',
    path: 'orders/claims',
    label: 'Your claims',
    hint: 'What went wrong, and what the seller says.',
  },
  {
    module: 'orders/refunds',
    path: 'orders/refunds',
    label: 'Refunds',
    hint: 'Money on its way back to you.',
  },
  {
    module: 'orders/invoices',
    path: 'orders/invoices',
    label: 'Invoices',
    hint: 'Year by year, to print or to save.',
  },
  {
    module: 'orders/warranties',
    path: 'orders/warranties',
    label: 'Warranties',
    hint: 'What is still covered when it breaks.',
  },
];

/** The start page of everything somebody bought. */
@Component({
  selector: 'orders-my-purchases-page',
  imports: [
    ArrivingSoon,
    Button,
    EmptyState,
    ErrorMessage,
    KindCard,
    Link,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    TextPipe,
    WaitingList,
  ],
  templateUrl: './my-purchases-page.html',
  styles: `
    section,
    orders-arriving-soon {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    p {
      color: var(--color-text-muted);
    }
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
      gap: calc(var(--space) * 4);
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class MyPurchasesPage {
  protected readonly orderViews = ORDER_VIEWS;
  private readonly store = inject(OverviewStore);
  private readonly modules = inject(Modules);

  protected readonly orders = this.store.list(() => ({
    sort: '-placedAt',
    pageSize: 50,
  }));
  private readonly claims = this.store.claims(() => ({
    filters: { status: 'waiting-for-buyer' },
  }));
  /** Nobody asks for bids where there are no auctions. */
  private readonly wonBids = this.store.bids(() =>
    this.modules.isOn('purchase/auctions')
      ? { filters: { status: 'won' } }
      : undefined,
  );
  private readonly wonLots = this.store.listings.some(() => {
    const won = this.wonBids.hasValue() ? this.wonBids.value()?.items : [];
    return won?.length ? won.map(({ listingId }) => listingId) : undefined;
  });
  private readonly shipments = this.store.shipments(() => ({
    filters: { status: 'sent,delayed,out-for-delivery' },
    pageSize: 50,
  }));

  /** Without the claims or the parcels, the rest still helps. */
  protected readonly tasks = computed(() =>
    waitingForYou({
      orders: this.orders.hasValue() ? this.orders.value().items : [],
      claims: this.claims.hasValue() ? this.claims.value().items : [],
      bids: this.wonBids.hasValue() ? this.wonBids.value()?.items : [],
      lots: this.wonLots.hasValue() ? this.wonLots.value() : [],
    }),
  );
  protected readonly parcels = computed(() =>
    this.shipments.hasValue() ? this.shipments.value().items : [],
  );
  protected readonly hasParcels = computed(
    () => arrivingByDay(this.parcels()).length > 0,
  );
  protected readonly latest = computed(() =>
    this.orders.hasValue() ? this.orders.value().items.slice(0, LATEST) : [],
  );
  protected readonly links = computed(() =>
    LINKS.filter(({ module }) => this.modules.isOn(module)),
  );

  constructor() {
    describePage(() => ({ title: 'My purchases', isPrivate: true }));
  }
}
