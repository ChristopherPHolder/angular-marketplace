import { toOptions } from '@marketplace/core/forms/util';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { OpportunitiesStore } from '@marketplace/quoting/opportunities/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** Possible sales before there is a quote. */
export const routes = pagesOf(
  {
    domain: 'quoting/opportunities',
    access: 'permission',
    store: OpportunitiesStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sales-opportunities',
      title: 'Sales opportunities',
      intro: 'Companies that may buy, and how far along.',
    },
    {
      page: 'detail',
      name: 'sales-opportunity',
      title: 'Sales opportunity',
    },
    {
      page: 'ask',
      name: 'log-an-opportunity',
      title: 'Log an opportunity',
      intro: 'Write down a lead before it gets lost.',
      submit: 'Log it',
      done: 'Logged. It appears in your forecast.',
      steps: [
        {
          name: 'Lead',
          schema: {
            fields: [
              {
                name: 'company',
                label: 'Company',
                type: 'text',
                required: true,
              },
              {
                name: 'theyNeed',
                label: 'What do they need?',
                type: 'long-text',
                required: true,
              },
              {
                name: 'estimatedValue',
                label: 'Estimated value',
                type: 'number',
                min: 0,
                max: 100000000,
              },
              { name: 'expectedClose', label: 'Expected close', type: 'date' },
              {
                name: 'likelihood',
                label: 'Likelihood',
                type: 'choice',
                options: toOptions(['Low', 'Medium', 'High']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'sales-forecast',
      title: 'Sales forecast',
      intro: 'What is likely to close, month by month.',
      views: QUOTE_VIEWS,
      all: 'quotes',
      notes: [
        {
          heading: 'Be honest',
          text: 'A forecast that only hopes helps nobody plan.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'plan-next-steps',
      title: 'Plan next steps',
      intro: 'Decide what happens next and when.',
      submit: 'Save the plan',
      done: 'Saved. You get a reminder.',
      steps: [
        {
          name: 'Step',
          schema: {
            fields: [
              {
                name: 'company',
                label: 'Company',
                type: 'text',
                required: true,
              },
              {
                name: 'nextStep',
                label: 'Next step',
                type: 'choice',
                required: true,
                options: toOptions(['Call', 'Meeting', 'Demo', 'Send quote']),
              },
              { name: 'on', label: 'On', type: 'date', required: true },
              { name: 'notes', label: 'Notes', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
