import { Component, computed, inject } from '@angular/core';
import { Hiring } from '@marketplace/company-site/applications/data-access';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  JOB_APPLICATION_SOURCE_OPTIONS,
  JOB_APPLICATION_STATUSES,
} from '@marketplace/entities/job-application/model';
import { ApplicantsTable } from '../applicants-table/applicants-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'updatedAt', label: 'Waiting longest first' },
  { value: '-appliedAt', label: 'Newest first' },
  { value: 'name', label: 'From A to Z' },
];

/** Everybody who applied, for any job. Whoever waits longest is on top. */
@Component({
  selector: 'company-site-applicants-page',
  imports: [
    ApplicantsTable,
    Button,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './applicants-page.html',
})
export class ApplicantsPage {
  private readonly hiring = inject(Hiring);
  private readonly jobs = this.hiring.jobs();

  protected readonly address = injectListAddress({
    sort: 'updatedAt',
    filters: ['status', 'jobId', 'source'],
  });
  protected readonly applicants = keepShowing(
    this.hiring.applicants(this.address.request),
  );
  protected readonly orders = ORDERS;
  protected readonly fields = computed((): readonly ListFilter[] => [
    {
      name: 'status',
      label: 'Status',
      options: JOB_APPLICATION_STATUSES,
      isMain: true,
    },
    {
      name: 'jobId',
      label: 'Job',
      options: this.jobs.hasValue()
        ? this.jobs.value().items.map(({ id, title }) => ({
            value: id,
            label: title,
          }))
        : [],
    },
    {
      name: 'source',
      label: 'Came from',
      options: JOB_APPLICATION_SOURCE_OPTIONS,
    },
  ]);

  constructor() {
    describePage(() => ({ title: 'Applicants', isPrivate: true }));
  }
}
