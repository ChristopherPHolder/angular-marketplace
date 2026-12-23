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
import { RepairWays } from '@marketplace/entities/repair/ui';
import { GradingStore } from '@marketplace/repairs/grading/data-access';
import { ItemsToGradePageTable } from '../items-to-grade-page-table/items-to-grade-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-receivedAt', label: 'Newest first' },
  { value: 'receivedAt', label: 'Oldest first' },
  { value: '-minutesWorked', label: 'Worked: highest first' },
];

/** Repaired things that still need a grade. */
@Component({
  selector: 'repairs-items-to-grade-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ItemsToGradePageTable,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    RepairWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './items-to-grade-page.html',
})
export class ItemsToGradePage {
  private readonly store = inject(GradingStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('repairs.grading.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-receivedAt',
    always: { status: 'ready' },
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
      title: 'Items to grade',
      description: 'Repaired things that still need a grade.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
