import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { NOTHING_SELECTED, Selection } from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StockItemWays } from '@marketplace/entities/stock-item/ui';
import { ReorderingStore } from '@marketplace/purchasing/reordering/data-access';
import { WhatToReorderPageTable } from '../what-to-reorder-page-table/what-to-reorder-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-quantity', label: 'In stock: highest first' },
  { value: '-reserved', label: 'Promised: highest first' },
  { value: '-onOrder', label: 'On its way: highest first' },
  { value: '-reorderAt', label: 'Reorder at: highest first' },
  { value: '-reorderTo', label: 'Fill up to: highest first' },
];

/** What is at or below its reorder level. */
@Component({
  selector: 'purchasing-what-to-reorder-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    StockItemWays,
    TextPipe,
    WhatToReorderPageTable,
  ],
  templateUrl: './what-to-reorder-page.html',
})
export class WhatToReorderPage {
  private readonly store = inject(ReorderingStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('purchasing.reordering.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-quantity',
    always: { status: 'available' },
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);

  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'What to reorder',
      description: 'What is at or below its reorder level.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
