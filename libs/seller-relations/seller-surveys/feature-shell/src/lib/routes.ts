import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SellerSurveysStore } from '@marketplace/seller-relations/seller-surveys/data-access';
import { FORM_VIEWS } from '@marketplace/entities/form/ui';

/** What sellers think, asked regularly. */
export const routes = pagesOf(
  {
    domain: 'seller-relations/seller-surveys',
    access: 'permission',
    store: SellerSurveysStore,
    views: FORM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'seller-surveys',
      title: 'Seller surveys',
      intro: 'Surveys running and finished.',
    },
    {
      page: 'detail',
      name: 'seller-survey',
      title: 'Seller survey',
    },
    {
      page: 'ask',
      name: 'ask-sellers',
      title: 'Ask sellers',
      intro: 'Short surveys get answered.',
      submit: 'Send the survey',
      done: 'The survey is on its way.',
      steps: [
        {
          name: 'Survey',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'questions',
                label: 'Questions',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Audience',
          schema: {
            fields: [
              {
                name: 'ask',
                label: 'Ask',
                type: 'choice',
                required: true,
                options: toOptions([
                  'All sellers',
                  'New sellers',
                  'Top sellers',
                ]),
              },
              { name: 'close', label: 'Close on', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'seller-sentiment',
      title: 'Seller sentiment',
      intro: 'How satisfied sellers are and what moves it.',
    },
    {
      page: 'ask',
      name: 'answer-seller-ideas',
      title: 'Answer seller ideas',
      intro: 'Say yes, not yet or no, and why.',
      submit: 'Publish the answer',
      done: 'Sellers see your answer next to the idea.',
      steps: [
        {
          name: 'Idea',
          schema: {
            fields: [
              {
                name: 'ideaSentence',
                label: 'The idea in a sentence',
                type: 'text',
                required: true,
              },
              {
                name: 'verdict',
                label: 'Verdict',
                type: 'choice',
                required: true,
                options: toOptions(['Planned', 'Maybe later', 'Not planned']),
              },
            ],
          },
        },
        {
          name: 'Answer',
          schema: {
            fields: [
              {
                name: 'explainVerdict',
                label: 'Explain the verdict',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
