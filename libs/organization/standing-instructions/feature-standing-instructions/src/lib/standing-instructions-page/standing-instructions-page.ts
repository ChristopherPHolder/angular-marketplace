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
  DOCUMENT_KIND_OPTIONS,
  DOCUMENT_STATUSES,
  DOCUMENT_VISIBILITY_OPTIONS,
} from '@marketplace/entities/document/model';
import { DocumentWays } from '@marketplace/entities/document/ui';
import { StandingInstructionsStore } from '@marketplace/organization/standing-instructions/data-access';
import { StandingInstructionsPageTable } from '../standing-instructions-page-table/standing-instructions-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-updatedAt', label: 'Newest first' },
  { value: 'updatedAt', label: 'Oldest first' },
  { value: '-version', label: 'Version: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: DOCUMENT_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: DOCUMENT_KIND_OPTIONS },
  {
    name: 'visibility',
    label: 'Who can see it',
    options: DOCUMENT_VISIBILITY_OPTIONS,
  },
];

/** Delivery, packing and billing instructions in one place. */
@Component({
  selector: 'organization-standing-instructions-page',
  imports: [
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
    StandingInstructionsPageTable,
    TextPipe,
  ],
  templateUrl: './standing-instructions-page.html',
})
export class StandingInstructionsPage {
  private readonly store = inject(StandingInstructionsStore);

  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['status', 'kind', 'visibility'],
  });
  protected readonly documents = this.store.documents(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Standing instructions',
      description: 'Delivery, packing and billing instructions in one place.',
      isPrivate: true,
    }));
  }
}
