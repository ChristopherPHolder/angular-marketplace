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
} from '@marketplace/entities/report/model';
import { ReportWays } from '@marketplace/entities/report/ui';
import { DecisionLogStore } from '@marketplace/rules-engine/decision-log/data-access';
import { DecisionsPageTable } from '../decisions-page-table/decisions-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'title', label: 'From A to Z' },
  { value: '-rows', label: 'Rows: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: REPORT_STATUSES, isMain: true },
  { name: 'topic', label: 'Topic', options: REPORT_TOPIC_OPTIONS },
  { name: 'schedule', label: 'Made', options: REPORT_SCHEDULE_OPTIONS },
];

/** Every decision, newest first. */
@Component({
  selector: 'rules-engine-decisions-page',
  imports: [
    Alert,
    BulkActions,
    DecisionsPageTable,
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
    TextPipe,
  ],
  templateUrl: './decisions-page.html',
})
export class DecisionsPage {
  private readonly store = inject(DecisionLogStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('rules-engine.decision-log.manage'),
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

  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Decisions',
      description: 'Every decision, newest first.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
