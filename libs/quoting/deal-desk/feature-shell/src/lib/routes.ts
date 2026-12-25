import { APPROVAL_RULE_VIEWS } from '@marketplace/entities/approval-rule/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DealDeskStore } from '@marketplace/quoting/deal-desk/data-access';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';

/** Unusual deals that need a second look. */
export const routes = pagesOf(
  {
    domain: 'quoting/deal-desk',
    access: 'permission',
    store: DealDeskStore,
    views: QUOTE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'deal-requests',
      title: 'Deal requests',
      intro: 'Deals waiting for the desk, oldest first.',
    },
    {
      page: 'detail',
      name: 'deal-request',
      title: 'Deal request',
    },
    {
      page: 'ask',
      name: 'submit-a-deal',
      title: 'Submit a deal',
      intro: 'Ask for terms outside the usual rules.',
      submit: 'Submit',
      done: 'The desk will answer within two days.',
      steps: [
        {
          name: 'Deal',
          schema: {
            fields: [
              {
                name: 'quoteNumber',
                label: 'Quote number',
                type: 'text',
                required: true,
              },
              {
                name: 'unusual',
                label: 'What is unusual?',
                type: 'long-text',
                required: true,
              },
              {
                name: 'discountPercent',
                label: 'Discount in percent',
                type: 'number',
                min: 0,
                max: 80,
              },
              {
                name: 'decisionNeededBy',
                label: 'Decision needed by',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'deal-desk-load',
      title: 'Deal desk load',
      intro: 'Volume, waiting time and who decides.',
      views: APPROVAL_RULE_VIEWS,
      all: 'approvalRules',
      notes: [
        {
          heading: 'Cleaner requests',
          text: 'Deals with a clear reason are decided sooner.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'decide-on-a-deal',
      title: 'Decide on a deal',
      intro: 'Approve, change or refuse.',
      submit: 'Record the decision',
      done: 'The requester is told.',
      steps: [
        {
          name: 'Decision',
          schema: {
            fields: [
              {
                name: 'dealReference',
                label: 'Deal reference',
                type: 'text',
                required: true,
              },
              {
                name: 'outcome',
                label: 'Outcome',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Approve',
                  'Approve with changes',
                  'Decline',
                ]),
              },
              { name: 'conditions', label: 'Conditions', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
