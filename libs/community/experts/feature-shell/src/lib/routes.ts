import { pagesOf } from '@marketplace/core/kinds/feature';
import { ExpertsStore } from '@marketplace/community/experts/data-access';
import { QUESTION_VIEWS } from '@marketplace/entities/question/ui';

/** People who really know. */
export const routes = pagesOf(
  {
    domain: 'community/experts',
    store: ExpertsStore,
    views: QUESTION_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'create',
      name: 'ask-an-expert',
      title: 'Ask an expert',
      intro: 'Somebody who does this for a living answers you.',
      submit: 'Ask',
      done: 'An expert answers within two days.',
      signedIn: true,
      about: 'listing',
    },
    {
      page: 'detail',
      name: 'expert',
      title: 'Expert',
    },
  ],
);
