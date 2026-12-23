import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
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
import {
  CLAIM_REASON_OPTIONS,
  CLAIM_STATUSES,
  CLAIM_WISH_OPTIONS,
} from '@marketplace/entities/claim/model';
import { ClaimWays } from '@marketplace/entities/claim/ui';
import { ReservesStore } from '@marketplace/insurance/reserves/data-access';
import { ClaimReservesPageTable } from '../claim-reserves-page-table/claim-reserves-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-openedAt', label: 'Newest first' },
  { value: 'openedAt', label: 'Oldest first' },
  { value: 'amount', label: 'Cheapest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CLAIM_STATUSES, isMain: true },
  { name: 'reason', label: 'Reason', options: CLAIM_REASON_OPTIONS },
  { name: 'wish', label: 'What they want', options: CLAIM_WISH_OPTIONS },
];

/** What is set aside, claim by claim. */
@Component({
  selector: 'insurance-claim-reserves-page',
  imports: [
    ClaimReservesPageTable,
    ClaimWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './claim-reserves-page.html',
})
export class ClaimReservesPage {
  private readonly store = inject(ReservesStore);

  protected readonly address = injectListAddress({
    sort: '-openedAt',
    filters: ['status', 'reason', 'wish'],
  });
  protected readonly claims = this.store.claims(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Claim reserves',
      description: 'What is set aside, claim by claim.',
      isPrivate: true,
    }));
  }
}
