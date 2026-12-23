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
  DOCUMENT_ABOUT_KIND_OPTIONS,
  DOCUMENT_STATUSES,
  DOCUMENT_VISIBILITY_OPTIONS,
} from '@marketplace/entities/document/model';
import { DocumentWays } from '@marketplace/entities/document/ui';
import { HandbookStore } from '@marketplace/staff/handbook/data-access';
import { HandbookPageTable } from '../handbook-page-table/handbook-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-updatedAt', label: 'Newest first' },
  { value: 'updatedAt', label: 'Oldest first' },
  { value: '-version', label: 'Version: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: DOCUMENT_STATUSES, isMain: true },
  {
    name: 'visibility',
    label: 'Who can see it',
    options: DOCUMENT_VISIBILITY_OPTIONS,
  },
  {
    name: 'aboutKind',
    label: 'About what',
    options: DOCUMENT_ABOUT_KIND_OPTIONS,
  },
];

/** Every page of the handbook. */
@Component({
  selector: 'staff-handbook-page',
  imports: [
    Alert,
    BulkActions,
    DocumentWays,
    ErrorMessage,
    HandbookPageTable,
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
  templateUrl: './handbook-page.html',
})
export class HandbookPage {
  private readonly store = inject(HandbookStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('staff.handbook.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['status', 'visibility', 'aboutKind'],
    always: { kind: 'handbook' },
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
      title: 'Handbook',
      description: 'Every page of the handbook.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
