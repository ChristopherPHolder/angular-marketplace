import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { NOTHING_SELECTED, Selection } from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { NotificationStatus } from '@marketplace/entities/notification/model';
import { NotificationSkeleton } from '@marketplace/entities/notification/ui';
import { AlertsStore } from '@marketplace/insights/alerts/data-access';
import { InsightAlertsPageBulkActions } from '../insight-alerts-page-bulk-actions/insight-alerts-page-bulk-actions';
import { InsightAlertsPageFilterBar } from '../insight-alerts-page-filter-bar/insight-alerts-page-filter-bar';
import { InsightAlertsPageTable } from '../insight-alerts-page-table/insight-alerts-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-sentAt', label: 'Newest first' },
  { value: 'sentAt', label: 'Oldest first' },
];

/** We watch your numbers, so you don't have to. */
@Component({
  selector: 'insights-insight-alerts-page',
  imports: [
    Alert,
    ErrorMessage,
    InsightAlertsPageBulkActions,
    InsightAlertsPageFilterBar,
    InsightAlertsPageTable,
    ListEmpty,
    ListPages,
    ListToolbar,
    NotificationSkeleton,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './insight-alerts-page.html',
})
export class InsightAlertsPage {
  private readonly store = inject(AlertsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('insights.alerts.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-sentAt',
    filters: ['status', 'tone', 'channel'],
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
      title: 'Insight alerts',
      description: 'We watch your numbers, so you don’t have to.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: NotificationStatus): Promise<void> {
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
