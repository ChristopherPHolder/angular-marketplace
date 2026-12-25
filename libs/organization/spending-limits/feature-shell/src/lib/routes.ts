import { pagesOf } from '@marketplace/core/kinds/feature';
import { SpendingLimitsStore } from '@marketplace/organization/spending-limits/data-access';
import { BUDGET_VIEWS } from '@marketplace/entities/budget/ui';

/** How much people and units may spend. */
export const routes = pagesOf(
  {
    domain: 'organization/spending-limits',
    access: 'signed-in',
    store: SpendingLimitsStore,
    views: BUDGET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'spending-limits',
      title: 'Spending limits',
      intro: 'Limits by person and team, with what is used.',
    },
    {
      page: 'detail',
      name: 'spending-limit',
      title: 'Spending limit',
    },
    {
      page: 'create',
      name: 'set-a-spending-limit',
      title: 'Set a spending limit',
      intro: 'Put a ceiling on a person or team.',
      submit: 'Set the limit',
      done: 'The limit is in place.',
    },
    {
      page: 'overview',
      name: 'limit-usage',
      title: 'Limit usage',
      intro: 'How close limits are to being used up.',
      notes: [
        {
          heading: 'Early warning',
          text: 'A warning at eighty percent leaves time to react.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'request-a-higher-limit',
      title: 'Request a higher limit',
      intro: 'Ask for more room, and say why.',
      submit: 'Send the request',
      done: 'Your request is with the budget owner.',
      about: 'user',
      steps: [
        {
          name: 'Request',
          schema: {
            fields: [
              {
                name: 'limitConcerned',
                label: 'Limit concerned',
                type: 'text',
                required: true,
              },
              {
                name: 'newAmount',
                label: 'New amount',
                type: 'number',
                required: true,
                min: 1,
                max: 10000000,
              },
              { name: 'until', label: 'Until', type: 'date' },
              {
                name: 'reason',
                label: 'Reason',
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
