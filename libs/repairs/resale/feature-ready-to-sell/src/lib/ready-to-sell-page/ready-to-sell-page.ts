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
import { ResaleStore } from '@marketplace/repairs/resale/data-access';
import { ReadyToSellPageTable } from '../ready-to-sell-page-table/ready-to-sell-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-receivedAt', label: 'Newest first' },
  { value: 'receivedAt', label: 'Oldest first' },
  { value: '-minutesWorked', label: 'Worked: highest first' },
];

/** Graded things that can go on sale. */
@Component({
  selector: 'repairs-ready-to-sell-page',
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
    ReadyToSellPageTable,
    RepairWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './ready-to-sell-page.html',
})
export class ReadyToSellPage {
  private readonly store = inject(ResaleStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('repairs.resale.manage'),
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
      title: 'Ready to sell',
      description: 'Graded things that can go on sale.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
