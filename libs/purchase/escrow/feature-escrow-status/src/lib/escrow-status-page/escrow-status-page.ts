import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { NOTHING_SELECTED, Selection } from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { PaymentStatus } from '@marketplace/entities/payment/model';
import { PaymentSkeleton } from '@marketplace/entities/payment/ui';
import { EscrowStore } from '@marketplace/purchase/escrow/data-access';
import { EscrowStatusPageBulkActions } from '../escrow-status-page-bulk-actions/escrow-status-page-bulk-actions';
import { EscrowStatusPageFilterBar } from '../escrow-status-page-filter-bar/escrow-status-page-filter-bar';
import { EscrowStatusPageTable } from '../escrow-status-page-table/escrow-status-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-createdAt', label: 'Newest first' },
  { value: 'createdAt', label: 'Oldest first' },
  { value: 'amount', label: 'Cheapest first' },
  { value: '-risk', label: 'Risk: highest first' },
];

/** Money we hold until both sides are happy. */
@Component({
  selector: 'purchase-escrow-status-page',
  imports: [
    Alert,
    ErrorMessage,
    EscrowStatusPageBulkActions,
    EscrowStatusPageFilterBar,
    EscrowStatusPageTable,
    ListEmpty,
    ListPages,
    ListToolbar,
    PageHeading,
    PageLayout,
    PaymentSkeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './escrow-status-page.html',
})
export class EscrowStatusPage {
  private readonly store = inject(EscrowStore);

  protected readonly address = injectListAddress({
    sort: '-createdAt',
    filters: ['status', 'purpose', 'method'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
  protected readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Escrow status',
      description: 'Money we hold until both sides are happy.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: PaymentStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).includes(status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
