import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { UsageStore } from '@marketplace/recurring/usage/data-access';
import { SUBSCRIPTION_VIEWS } from '@marketplace/entities/subscription/ui';

/** Measuring what is used and charging for it. */
export const routes = pagesOf(
  {
    domain: 'recurring/usage',
    access: 'permission',
    store: UsageStore,
    views: SUBSCRIPTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'usage-meters',
      title: 'Usage meters',
      intro: 'Meters and what they recorded.',
      views: METRIC_VIEWS,
      all: 'metrics',
    },
    {
      page: 'detail',
      name: 'usage-meter',
      title: 'Usage meter',
      views: METRIC_VIEWS,
      one: 'metric',
      all: 'metrics',
    },
    {
      page: 'ask',
      name: 'define-a-meter',
      title: 'Define a meter',
      intro: 'Decide what is counted.',
      submit: 'Create the meter',
      done: 'The meter is ready to receive records.',
      steps: [
        {
          name: 'Meter',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              { name: 'unit', label: 'Unit', type: 'text', required: true },
              {
                name: 'addUpBy',
                label: 'Add up by',
                type: 'choice',
                options: toOptions(['Sum', 'Highest value', 'Last value']),
              },
              {
                name: 'pricePerUnit',
                label: 'Price per unit',
                type: 'number',
                required: true,
                min: 0,
                max: 10000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'usage-trends',
      title: 'Usage trends',
      intro: 'How consumption changes from week to week.',
      notes: [
        {
          heading: 'Surprises',
          text: 'A sudden jump is worth a message before the bill.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'correct-usage-records',
      title: 'Correct usage records',
      intro: 'Fix a wrong reading before it is billed.',
      submit: 'Correct it',
      done: 'Corrected. The next invoice shows it.',
      steps: [
        {
          name: 'Correction',
          schema: {
            fields: [
              {
                name: 'subscriptionReference',
                label: 'Subscription reference',
                type: 'text',
                required: true,
              },
              { name: 'day', label: 'Day', type: 'date', required: true },
              {
                name: 'correctQuantity',
                label: 'Correct quantity',
                type: 'number',
                required: true,
                min: 0,
                max: 100000000,
              },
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
