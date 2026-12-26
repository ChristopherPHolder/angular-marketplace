import { Component, computed, inject } from '@angular/core';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HistoryStore } from '@marketplace/orders/history/data-access';
import { byMonth } from '@marketplace/orders/history/util';
import { OrdersMonth } from '../orders-month/orders-month';
import { OrdersTabs } from '../orders-tabs/orders-tabs';

const ORDERS: readonly ListOrder[] = [
  { value: '-placedAt', label: 'Newest first' },
  { value: 'placedAt', label: 'Oldest first' },
];

/** Everything somebody bought, month by month, with what to do about each. */
@Component({
  selector: 'orders-orders-page',
  imports: [
    Button,
    ErrorMessage,
    Icon,
    ListEmpty,
    ListPages,
    ListToolbar,
    MarketLink,
    LoadingState,
    OrdersMonth,
    OrdersTabs,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './orders-page.html',
})
export class OrdersPage {
  private readonly store = inject(HistoryStore);

  protected readonly address = injectListAddress({
    sort: '-placedAt',
    filters: ['status'],
    pageSize: 10,
  });
  protected readonly list = keepShowing(this.store.list(this.address.request));
  protected readonly months = computed(() =>
    byMonth(this.list.hasValue() ? this.list.value().items : []),
  );
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Orders',
      description: 'Everything you bought, with the newest on top.',
      isPrivate: true,
    }));
  }
}
