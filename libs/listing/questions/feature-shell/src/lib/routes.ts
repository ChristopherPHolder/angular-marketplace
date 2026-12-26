import { pagesOf } from '@marketplace/core/kinds/feature';

/** What buyers ask before they buy. */
export const routes = pagesOf({ domain: 'listing/questions' }, [
  {
    page: 'own',
    name: 'all-questions',
    title: 'Questions and answers',
    load: async () =>
      (await import('@marketplace/listing/questions/feature-all-questions'))
        .AllQuestionsPage,
  },
]);
