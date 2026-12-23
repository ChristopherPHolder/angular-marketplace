import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { sharedSteps } from '@marketplace/core/processes/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  Selection,
} from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  PAYMENT_METHOD_OPTIONS,
  PAYMENT_PURPOSE_OPTIONS,
  PAYMENT_STATUSES,
  PaymentStatus,
} from '@marketplace/entities/payment/model';
import { PaymentWays } from '@marketplace/entities/payment/ui';
import { PaymentApprovalsStore } from '@marketplace/treasury/payment-approvals/data-access';
import { PaymentsToReleasePageTable } from '../payments-to-release-page-table/payments-to-release-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-createdAt', label: 'Newest first' },
  { value: 'createdAt', label: 'Oldest first' },
  { value: 'amount', label: 'Cheapest first' },
  { value: '-risk', label: 'Risk: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: PAYMENT_STATUSES, isMain: true },
  { name: 'purpose', label: 'For', options: PAYMENT_PURPOSE_OPTIONS },
  { name: 'method', label: 'Paid with', options: PAYMENT_METHOD_OPTIONS },
];

/** Payments waiting for approval. */
@Component({
  selector: 'treasury-payments-to-release-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    PaymentWays,
    PaymentsToReleasePageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './payments-to-release-page.html',
})
export class PaymentsToReleasePage {
  private readonly store = inject(PaymentApprovalsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('treasury.payment-approvals.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-createdAt',
    filters: ['status', 'purpose', 'method'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
  protected readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly steps = computed(() =>
    sharedSteps(this.chosenOnes(), (one) => this.store.steps(one)),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Payments to release',
      description: 'Payments waiting for approval.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: PaymentStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).some(({ value }) => value === status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected moveThese(
    ids: readonly string[],
    status: PaymentStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
