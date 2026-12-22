import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { QuestionSkeleton } from '@marketplace/entities/question/ui';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import { AllQuestionsPageFilterBar } from '../all-questions-page-filter-bar/all-questions-page-filter-bar';
import { AllQuestionsPageTable } from '../all-questions-page-table/all-questions-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-askedAt', label: 'Newest first' },
  { value: 'askedAt', label: 'Oldest first' },
  { value: '-helpful', label: 'Found helpful: highest first' },
];

/** Asked by buyers, answered by the seller. */
@Component({
  selector: 'listing-all-questions-page',
  imports: [
    AllQuestionsPageFilterBar,
    AllQuestionsPageTable,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    PageHeading,
    PageLayout,
    QuestionSkeleton,
    Slot,
  ],
  templateUrl: './all-questions-page.html',
})
export class AllQuestionsPage {
  private readonly store = inject(QuestionsStore);

  protected readonly address = injectListAddress({
    sort: '-askedAt',
    filters: ['status'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'All questions',
      description: 'Asked by buyers, answered by the seller.',
    }));
  }
}
