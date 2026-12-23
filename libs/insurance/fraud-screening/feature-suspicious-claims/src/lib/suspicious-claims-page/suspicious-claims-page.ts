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
import { FraudScreeningStore } from '@marketplace/insurance/fraud-screening/data-access';
import { SuspiciousClaimsPageTable } from '../suspicious-claims-page-table/suspicious-claims-page-table';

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

/** What the signals picked out. */
@Component({
  selector: 'insurance-suspicious-claims-page',
  imports: [
    AbuseReportWays,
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
    Slot,
    SuspiciousClaimsPageTable,
    TextPipe,
  ],
  templateUrl: './suspicious-claims-page.html',
})
export class SuspiciousClaimsPage {
  private readonly store = inject(FraudScreeningStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('insurance.fraud-screening.manage'),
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
      title: 'Suspicious claims',
      description: 'What the signals picked out.',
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
