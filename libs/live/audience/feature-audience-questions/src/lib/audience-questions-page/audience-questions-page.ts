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
import { QUESTION_STATUSES } from '@marketplace/entities/question/model';
import { QuestionWays } from '@marketplace/entities/question/ui';
import { AudienceStore } from '@marketplace/live/audience/data-access';
import { AudienceQuestionsPageTable } from '../audience-questions-page-table/audience-questions-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-askedAt', label: 'Newest first' },
  { value: 'askedAt', label: 'Oldest first' },
  { value: '-helpful', label: 'Found helpful: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: QUESTION_STATUSES, isMain: true },
];

/** Questions from viewers, the most wanted first. */
@Component({
  selector: 'live-audience-questions-page',
  imports: [
    AudienceQuestionsPageTable,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    QuestionWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './audience-questions-page.html',
})
export class AudienceQuestionsPage {
  private readonly store = inject(AudienceStore);

  protected readonly address = injectListAddress({
    sort: '-askedAt',
    filters: ['status'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Audience questions',
      description: 'Questions from viewers, the most wanted first.',
    }));
  }
}
