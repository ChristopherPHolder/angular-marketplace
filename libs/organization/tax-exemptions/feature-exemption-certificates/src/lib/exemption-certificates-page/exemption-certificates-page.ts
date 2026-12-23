import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CERTIFICATE_KIND_OPTIONS,
  CERTIFICATE_STATUSES,
} from '@marketplace/entities/certificate/model';
import { CertificateWays } from '@marketplace/entities/certificate/ui';
import { TaxExemptionsStore } from '@marketplace/organization/tax-exemptions/data-access';
import { ExemptionCertificatesPageTable } from '../exemption-certificates-page-table/exemption-certificates-page-table';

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

/** Certificates by region, with their expiry. */
@Component({
  selector: 'organization-exemption-certificates-page',
  imports: [
    CertificateWays,
    ErrorMessage,
    ExemptionCertificatesPageTable,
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
  templateUrl: './exemption-certificates-page.html',
})
export class ExemptionCertificatesPage {
  private readonly store = inject(TaxExemptionsStore);

  protected readonly address = injectListAddress({
    sort: 'expiresAt',
    filters: ['status', 'kind'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Exemption certificates',
      description: 'Certificates by region, with their expiry.',
      isPrivate: true,
    }));
  }
}
