import { Component, inject } from '@angular/core';
import { InvestorsStore } from '@marketplace/company-site/investors/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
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
  DOCUMENT_ABOUT_KIND_OPTIONS,
  DOCUMENT_VISIBILITY_OPTIONS,
} from '@marketplace/entities/document/model';
import { DocumentCard, DocumentWays } from '@marketplace/entities/document/ui';

const ORDERS: readonly ListOrder[] = [
  { value: '-updatedAt', label: 'Newest first' },
  { value: 'updatedAt', label: 'Oldest first' },
  { value: '-version', label: 'Version: highest first' },
];
const FILTERS: readonly ListFilter[] = [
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

/** Yearly and quarterly reports. */
@Component({
  selector: 'company-site-financial-reports-page',
  imports: [
    Arrangement,
    DocumentCard,
    DocumentWays,
    Each,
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
  templateUrl: './financial-reports-page.html',
})
export class FinancialReportsPage {
  private readonly store = inject(InvestorsStore);

  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['visibility', 'aboutKind'],
    always: { kind: 'report' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Financial reports',
      description: 'Yearly and quarterly reports.',
    }));
  }
}
