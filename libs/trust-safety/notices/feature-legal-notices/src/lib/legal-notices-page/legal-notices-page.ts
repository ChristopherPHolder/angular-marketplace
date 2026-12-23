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
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_STATUSES,
  ABUSE_REPORT_SUBJECT_OPTIONS,
  AbuseReportStatus,
} from '@marketplace/entities/abuse-report/model';
import { AbuseReportWays } from '@marketplace/entities/abuse-report/ui';
import { NoticesStore } from '@marketplace/trust-safety/notices/data-access';
import { LegalNoticesPageTable } from '../legal-notices-page-table/legal-notices-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-reportedAt', label: 'Newest first' },
  { value: 'reportedAt', label: 'Oldest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: ABUSE_REPORT_STATUSES,
    isMain: true,
  },
  { name: 'subject', label: 'Reported', options: ABUSE_REPORT_SUBJECT_OPTIONS },
  { name: 'reason', label: 'Reason', options: ABUSE_REPORT_REASON_OPTIONS },
];

/** Notices received, with the time left to answer. */
@Component({
  selector: 'trust-safety-legal-notices-page',
  imports: [
    AbuseReportWays,
    Alert,
    BulkActions,
    ErrorMessage,
    LegalNoticesPageTable,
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
  templateUrl: './legal-notices-page.html',
})
export class LegalNoticesPage {
  private readonly store = inject(NoticesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('trust-safety.notices.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-reportedAt',
    filters: ['status', 'subject', 'reason'],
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
      title: 'Legal notices',
      description: 'Notices received, with the time left to answer.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: AbuseReportStatus): Promise<void> {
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
    status: AbuseReportStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
