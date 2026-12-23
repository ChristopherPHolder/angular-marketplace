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
  RELEASE_KIND_OPTIONS,
  RELEASE_STATUSES,
} from '@marketplace/entities/release/model';
import { ReleaseWays } from '@marketplace/entities/release/ui';
import { RuleReleasesStore } from '@marketplace/rules-engine/rule-releases/data-access';
import { RuleReleasesPageTable } from '../rule-releases-page-table/rule-releases-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-plannedAt', label: 'Newest first' },
  { value: 'plannedAt', label: 'Oldest first' },
  { value: '-changes', label: 'Changes: highest first' },
  { value: '-rolledOut', label: 'Rolled out: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: RELEASE_STATUSES, isMain: true },
  { name: 'kind', label: 'What', options: RELEASE_KIND_OPTIONS },
];

/** What went out, what is planned and what was rolled back. */
@Component({
  selector: 'rules-engine-rule-releases-page',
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
    ReleaseWays,
    RuleReleasesPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './rule-releases-page.html',
})
export class RuleReleasesPage {
  private readonly store = inject(RuleReleasesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('rules-engine.rule-releases.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-plannedAt',
    filters: ['status', 'kind'],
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
      title: 'Rule releases',
      description: 'What went out, what is planned and what was rolled back.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
