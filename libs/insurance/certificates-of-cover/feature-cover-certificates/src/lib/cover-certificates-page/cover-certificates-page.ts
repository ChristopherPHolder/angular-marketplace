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
  CERTIFICATE_KIND_OPTIONS,
  CERTIFICATE_STATUSES,
} from '@marketplace/entities/certificate/model';
import { CertificateWays } from '@marketplace/entities/certificate/ui';
import { CertificatesOfCoverStore } from '@marketplace/insurance/certificates-of-cover/data-access';
import { CoverCertificatesPageTable } from '../cover-certificates-page-table/cover-certificates-page-table';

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

/** Certificates issued and still valid. */
@Component({
  selector: 'insurance-cover-certificates-page',
  imports: [
    Alert,
    BulkActions,
    CertificateWays,
    CoverCertificatesPageTable,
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
  templateUrl: './cover-certificates-page.html',
})
export class CoverCertificatesPage {
  private readonly store = inject(CertificatesOfCoverStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('insurance.certificates-of-cover.manage'),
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

  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Cover certificates',
      description: 'Certificates issued and still valid.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
