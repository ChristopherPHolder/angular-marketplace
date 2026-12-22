import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { PromotionSkeleton } from '@marketplace/entities/promotion/ui';
import { VouchersStore } from '@marketplace/purchase/vouchers/data-access';
import { VouchersPageCards } from '../vouchers-page-cards/vouchers-page-cards';
import { VouchersPageFilterBar } from '../vouchers-page-filter-bar/vouchers-page-filter-bar';

const ORDERS: readonly ListOrder[] = [
  { value: 'endsAt', label: 'Oldest first' },
  { value: '-endsAt', label: 'Newest first' },
  { value: '-used', label: 'Used: highest first' },
];

/** The codes you can use right now. */
@Component({
  selector: 'purchase-vouchers-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    PageHeading,
    PageLayout,
    PromotionSkeleton,
    Slot,
    VouchersPageCards,
    VouchersPageFilterBar,
  ],
  templateUrl: './vouchers-page.html',
})
export class VouchersPage {
  private readonly store = inject(VouchersStore);

  protected readonly address = injectListAddress({
    sort: 'endsAt',
    filters: ['kind'],
    always: { status: 'active' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Vouchers',
      description: 'The codes you can use right now.',
    }));
  }
}
