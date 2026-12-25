import { pagesOf } from '@marketplace/core/kinds/feature';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import { QUESTION_VIEWS } from '@marketplace/entities/question/ui';

/** What buyers ask before they buy. */
export const routes = pagesOf(
  {
    domain: 'listing/questions',
    store: QuestionsStore,
    views: QUESTION_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'list',
      name: 'all-questions',
      title: 'All questions',
      intro: 'Asked by buyers, answered by the seller.',
    },
  ],
);
