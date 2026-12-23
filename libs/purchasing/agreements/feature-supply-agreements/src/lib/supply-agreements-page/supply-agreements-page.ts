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
  DOCUMENT_ABOUT_KIND_OPTIONS,
  DOCUMENT_STATUSES,
  DOCUMENT_VISIBILITY_OPTIONS,
  DocumentStatus,
} from '@marketplace/entities/document/model';
import { DocumentWays } from '@marketplace/entities/document/ui';
import { AgreementsStore } from '@marketplace/purchasing/agreements/data-access';
import { SupplyAgreementsPageTable } from '../supply-agreements-page-table/supply-agreements-page-table';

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

/** What was agreed, and until when. */
@Component({
  selector: 'purchasing-supply-agreements-page',
  imports: [
    Alert,
    BulkActions,
    DocumentWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    SupplyAgreementsPageTable,
    TextPipe,
  ],
  templateUrl: './supply-agreements-page.html',
})
export class SupplyAgreementsPage {
  private readonly store = inject(AgreementsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('purchasing.agreements.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['status', 'visibility', 'aboutKind'],
    always: { kind: 'contract' },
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
      title: 'Supply agreements',
      description: 'What was agreed, and until when.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: DocumentStatus): Promise<void> {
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
    status: DocumentStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
