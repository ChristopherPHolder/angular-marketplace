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
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SOURCE_CONNECTION_STATUSES,
} from '@marketplace/entities/source-connection/model';
import { SourceConnectionWays } from '@marketplace/entities/source-connection/ui';
import { ImportsStore } from '@marketplace/studio/imports/data-access';
import { ImportRunsPageTable } from '../import-runs-page-table/import-runs-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-items', label: 'Things: highest first' },
  { value: '-successRate', label: 'Answers: highest first' },
  { value: '-milliseconds', label: 'Takes: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: SOURCE_CONNECTION_STATUSES,
    isMain: true,
  },
  {
    name: 'schedule',
    label: 'Asked',
    options: SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  },
];

/** What came in, and what didn't. */
@Component({
  selector: 'studio-import-runs-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ImportRunsPageTable,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    SourceConnectionWays,
    TextPipe,
  ],
  templateUrl: './import-runs-page.html',
})
export class ImportRunsPage {
  private readonly store = inject(ImportsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('studio.imports.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'schedule'],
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
      title: 'Import runs',
      description: 'What came in, and what didn’t.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
