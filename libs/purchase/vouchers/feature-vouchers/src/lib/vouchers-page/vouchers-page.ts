import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PROMOTION_KIND_OPTIONS } from '@marketplace/entities/promotion/model';
import {
  PromotionCard,
  PromotionWays,
} from '@marketplace/entities/promotion/ui';
import { VouchersStore } from '@marketplace/purchase/vouchers/data-access';

const ORDERS: readonly ListOrder[] = [
  { value: 'endsAt', label: 'Oldest first' },
  { value: '-endsAt', label: 'Newest first' },
  { value: '-used', label: 'Used: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'kind', label: 'Kind', options: PROMOTION_KIND_OPTIONS },
];

/** The codes you can use right now. */
@Component({
  selector: 'purchase-vouchers-page',
  imports: [
    Arrangement,
    Each,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    PromotionCard,
    PromotionWays,
    Slot,
    TextPipe,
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
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Vouchers',
      description: 'The codes you can use right now.',
    }));
  }
}
