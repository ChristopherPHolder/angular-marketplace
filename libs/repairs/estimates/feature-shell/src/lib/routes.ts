import { pagesOf } from '@marketplace/core/kinds/feature';
import { EstimatesStore } from '@marketplace/repairs/estimates/data-access';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';

/** Saying the price before the work. */
export const routes = pagesOf(
  {
    domain: 'repairs/estimates',
    access: 'permission',
    store: EstimatesStore,
    views: QUOTE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'repair-estimates',
      title: 'Repair estimates',
      intro: 'Estimates, and which wait for a yes.',
    },
    {
      page: 'ask',
      name: 'estimate-a-repair',
      title: 'Estimate a repair',
      intro: 'What it takes and what it costs, before anybody starts.',
      submit: 'Send the estimate',
      done: 'The customer has it.',
      steps: [
        {
          name: 'Work',
          schema: {
            fields: [
              {
                name: 'broken',
                label: 'What is broken?',
                type: 'long-text',
                required: true,
              },
              {
                name: 'hours',
                label: 'Hours',
                type: 'number',
                min: 0,
                max: 200,
              },
            ],
          },
        },
        {
          name: 'Price',
          schema: {
            fields: [
              {
                name: 'parts',
                label: 'Parts',
                type: 'number',
                min: 0,
                max: 100000,
              },
              {
                name: 'labour',
                label: 'Labour',
                type: 'number',
                required: true,
                min: 0,
                max: 100000,
              },
              {
                name: 'validDays',
                label: 'Valid for days',
                type: 'number',
                required: true,
                min: 1,
                max: 90,
              },
            ],
          },
        },
      ],
    },
  ],
);
