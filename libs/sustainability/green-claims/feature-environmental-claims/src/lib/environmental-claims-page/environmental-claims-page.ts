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
  CERTIFICATE_KIND_OPTIONS,
  CERTIFICATE_STATUSES,
  CertificateStatus,
} from '@marketplace/entities/certificate/model';
import { CertificateWays } from '@marketplace/entities/certificate/ui';
import { GreenClaimsStore } from '@marketplace/sustainability/green-claims/data-access';
import { EnvironmentalClaimsPageTable } from '../environmental-claims-page-table/environmental-claims-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'expiresAt', label: 'Oldest first' },
  { value: '-expiresAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: CERTIFICATE_STATUSES,
    isMain: true,
  },
  { name: 'kind', label: 'Kind', options: CERTIFICATE_KIND_OPTIONS },
];

/** Claims made, and their proof. */
@Component({
  selector: 'sustainability-environmental-claims-page',
  imports: [
    Alert,
    BulkActions,
    CertificateWays,
    EnvironmentalClaimsPageTable,
    ErrorMessage,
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
  templateUrl: './environmental-claims-page.html',
})
export class EnvironmentalClaimsPage {
  private readonly store = inject(GreenClaimsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('sustainability.green-claims.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'expiresAt',
    filters: ['status', 'kind'],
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
      title: 'Environmental claims',
      description: 'Claims made, and their proof.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: CertificateStatus): Promise<void> {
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
    status: CertificateStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
