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
  REPORT_SCHEDULE_OPTIONS,
  REPORT_STATUSES,
  REPORT_TOPIC_OPTIONS,
  ReportStatus,
} from '@marketplace/entities/report/model';
import { ReportWays } from '@marketplace/entities/report/ui';
import { DisclosuresStore } from '@marketplace/sustainability/disclosures/data-access';
import { SustainabilityDisclosuresPageTable } from '../sustainability-disclosures-page-table/sustainability-disclosures-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'title', label: 'From A to Z' },
  { value: '-rows', label: 'Rows: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: REPORT_STATUSES, isMain: true },
  { name: 'topic', label: 'Topic', options: REPORT_TOPIC_OPTIONS },
  { name: 'schedule', label: 'Made', options: REPORT_SCHEDULE_OPTIONS },
];

/** Disclosures and their state. */
@Component({
  selector: 'sustainability-sustainability-disclosures-page',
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
    ReportWays,
    Slot,
    SustainabilityDisclosuresPageTable,
    TextPipe,
  ],
  templateUrl: './sustainability-disclosures-page.html',
})
export class SustainabilityDisclosuresPage {
  private readonly store = inject(DisclosuresStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('sustainability.disclosures.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'title',
    filters: ['status', 'topic', 'schedule'],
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
      title: 'Sustainability disclosures',
      description: 'Disclosures and their state.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: ReportStatus): Promise<void> {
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
    status: ReportStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
