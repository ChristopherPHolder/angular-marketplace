import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListPages } from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RefundsStore } from '@marketplace/orders/refunds/data-access';
import { RefundRow } from '../refund-row/refund-row';
import { RefundsYear } from '../refunds-year/refunds-year';

/** Money that came back, or is about to. */
@Component({
  selector: 'orders-refunds-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListPages,
    LoadingState,
    PageHeading,
    PageLayout,
    RefundRow,
    RefundsYear,
    Slot,
    TextPipe,
  ],
  templateUrl: './refunds-page.html',
  styles: `
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class RefundsPage {
  protected readonly address = injectListAddress({
    sort: '-createdAt',
    filters: ['orderId'],
    always: { status: 'refunded,partly-refunded' },
    pageSize: 12,
  });
  protected readonly list = inject(RefundsStore).list(this.address.request);

  constructor() {
    describePage(() => ({ title: 'Refunds', isPrivate: true }));
  }
}
