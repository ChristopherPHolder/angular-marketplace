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
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { NOTHING_SELECTED, Selection } from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RepairStatus } from '@marketplace/entities/repair/model';
import { RepairWays } from '@marketplace/entities/repair/ui';
import { IntakeStore } from '@marketplace/repairs/intake/data-access';
import { ItemsTakenInPageTable } from '../items-taken-in-page-table/items-taken-in-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-receivedAt', label: 'Newest first' },
  { value: 'receivedAt', label: 'Oldest first' },
  { value: '-minutesWorked', label: 'Worked: highest first' },
];

/** What arrived and waits to be looked at. */
@Component({
  selector: 'repairs-items-taken-in-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ItemsTakenInPageTable,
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
  templateUrl: './items-taken-in-page.html',
})
export class ItemsTakenInPage {
  private readonly store = inject(IntakeStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('repairs.intake.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-receivedAt',
    always: { status: 'received' },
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
  protected readonly steps = computed(() =>
    sharedSteps(this.chosenOnes(), (one) => this.store.steps(one)),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Items taken in',
      description: 'What arrived and waits to be looked at.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: RepairStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).some(({ value }) => value === status),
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
  protected moveThese(
    ids: readonly string[],
    status: RepairStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
