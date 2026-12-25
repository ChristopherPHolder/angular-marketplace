import { pagesOf } from '@marketplace/core/kinds/feature';
import { SurveysStore } from '@marketplace/content/surveys/data-access';
import { FORM_VIEWS } from '@marketplace/entities/form/ui';

/** Asking people what they think. */
export const routes = pagesOf(
  {
    domain: 'content/surveys',
    access: 'permission',
    store: SurveysStore,
    views: FORM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'surveys',
      title: 'Surveys',
      intro: 'Running and finished surveys.',
      always: { kind: 'survey' },
    },
    {
      page: 'create',
      name: 'survey-builder',
      title: 'Survey builder',
      intro: 'Few questions get more answers than many.',
      submit: 'Create the survey',
      done: 'The survey is ready. Open it when the questions are right.',
    },
    {
      page: 'overview',
      name: 'survey-results',
      title: 'Survey results',
      intro: 'How many answered, and which surveys still collect.',
      notes: [
        {
          heading: 'Read with care',
          text: 'People who answer are rarely the average. Look at who did before you decide.',
        },
      ],
    },
  ],
);
