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
import { VerificationStore } from '@marketplace/seller-success/verification/data-access';
import { VerificationStepsPageTable } from '../verification-steps-page-table/verification-steps-page-table';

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

/** What still needs proof. */
@Component({
  selector: 'seller-success-verification-steps-page',
  imports: [
    CertificateWays,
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
    VerificationStepsPageTable,
  ],
  templateUrl: './verification-steps-page.html',
})
export class VerificationStepsPage {
  private readonly store = inject(VerificationStore);

  protected readonly address = injectListAddress({
    sort: 'expiresAt',
    filters: ['status', 'kind'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Verification steps',
      description: 'What still needs proof.',
      isPrivate: true,
    }));
  }
}
