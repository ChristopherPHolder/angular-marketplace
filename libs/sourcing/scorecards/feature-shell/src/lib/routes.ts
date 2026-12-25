import { pagesOf } from '@marketplace/core/kinds/feature';
import { ScorecardsStore } from '@marketplace/sourcing/scorecards/data-access';
import { SUPPLIER_VIEWS } from '@marketplace/entities/supplier/ui';

/** How well suppliers keep their promises. */
export const routes = pagesOf(
  {
    domain: 'sourcing/scorecards',
    access: 'permission',
    store: ScorecardsStore,
    views: SUPPLIER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'supplier-scorecards',
      title: 'Supplier scorecards',
      intro: 'Scores for delivery, quality and price, best first.',
    },
    {
      page: 'detail',
      name: 'supplier-scorecard',
      title: 'Supplier scorecard',
    },
    {
      page: 'ask',
      name: 'rate-a-supplier',
      title: 'Rate a supplier',
      intro: 'Rate while the delivery is fresh in your memory.',
      submit: 'Save the rating',
      done: 'Saved. It counts in the next scorecard.',
      steps: [
        {
          name: 'Rating',
          schema: {
            fields: [
              {
                name: 'supplier',
                label: 'Supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'time',
                label: 'On time',
                type: 'number',
                required: true,
                min: 1,
                max: 5,
              },
              {
                name: 'quality',
                label: 'Quality',
                type: 'number',
                required: true,
                min: 1,
                max: 5,
              },
              {
                name: 'communication',
                label: 'Communication',
                type: 'number',
                required: true,
                min: 1,
                max: 5,
              },
              { name: 'comment', label: 'Comment', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'scorecard-trends',
      title: 'Scorecard trends',
      intro: 'Which suppliers are getting better or worse.',
      notes: [
        {
          heading: 'Look at the slope',
          text: 'A falling score matters more than one bad month.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'plan-an-improvement',
      title: 'Plan an improvement',
      intro: 'Turn a weak score into dates and actions.',
      submit: 'Agree the plan',
      done: 'The plan is shared with the supplier.',
      steps: [
        {
          name: 'Plan',
          schema: {
            fields: [
              {
                name: 'supplier',
                label: 'Supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'problem',
                label: 'Problem',
                type: 'long-text',
                required: true,
              },
              {
                name: 'action',
                label: 'Action',
                type: 'long-text',
                required: true,
              },
              {
                name: 'doneBy',
                label: 'Done by',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
