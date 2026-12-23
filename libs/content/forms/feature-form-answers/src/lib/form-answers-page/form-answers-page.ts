import { Component, inject } from '@angular/core';
import { FormsStore } from '@marketplace/content/forms/data-access';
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
  FORM_ANSWER_PLACE_OPTIONS,
  FORM_ANSWER_STATUSES,
} from '@marketplace/entities/form-answer/model';
import { FormAnswerWays } from '@marketplace/entities/form-answer/ui';
import { FormAnswersPageTable } from '../form-answers-page-table/form-answers-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-sentAt', label: 'Newest first' },
  { value: 'sentAt', label: 'Oldest first' },
  { value: '-seconds', label: 'Time taken: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: FORM_ANSWER_STATUSES,
    isMain: true,
  },
  { name: 'place', label: 'Where', options: FORM_ANSWER_PLACE_OPTIONS },
];

/** What people sent in, newest first. */
@Component({
  selector: 'content-form-answers-page',
  imports: [
    ErrorMessage,
    FormAnswerWays,
    FormAnswersPageTable,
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
  templateUrl: './form-answers-page.html',
})
export class FormAnswersPage {
  private readonly store = inject(FormsStore);

  protected readonly address = injectListAddress({
    sort: '-sentAt',
    filters: ['status', 'place'],
  });
  protected readonly formAnswers = this.store.formAnswers(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Form answers',
      description: 'What people sent in, newest first.',
      isPrivate: true,
    }));
  }
}
