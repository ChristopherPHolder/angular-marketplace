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
import { LotStatus } from '@marketplace/entities/lot/model';
import { LotWays } from '@marketplace/entities/lot/ui';
import { UnsoldStore } from '@marketplace/saleroom/unsold/data-access';
import { UnsoldLotsPageTable } from '../unsold-lots-page-table/unsold-lots-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'number', label: 'Lot number: lowest first' },
  { value: '-number', label: 'Lot number: highest first' },
  { value: 'estimate', label: 'Cheapest first' },
  { value: '-bids', label: 'Bids: highest first' },
  { value: '-closesAt', label: 'Newest first' },
];

/** Lots that can still be bought. */
@Component({
  selector: 'saleroom-unsold-lots-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    LotWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    UnsoldLotsPageTable,
  ],
  templateUrl: './unsold-lots-page.html',
})
export class UnsoldLotsPage {
  private readonly store = inject(UnsoldStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('saleroom.unsold.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'number',
    always: { status: 'unsold' },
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
      title: 'Unsold lots',
      description: 'Lots that can still be bought.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: LotStatus): Promise<void> {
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
    status: LotStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
