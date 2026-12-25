import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CashForecastStore } from '@marketplace/treasury/cash-forecast/data-access';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';

/** What will come in and go out. */
export const routes = pagesOf(
  {
    domain: 'treasury/cash-forecast',
    access: 'permission',
    store: CashForecastStore,
    views: PLAN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'cash-forecasts',
      title: 'Cash forecasts',
      intro: 'Forecasts by period.',
    },
    {
      page: 'detail',
      name: 'cash-forecast',
      title: 'Cash forecast',
    },
    {
      page: 'ask',
      name: 'adjust-a-forecast',
      title: 'Adjust a forecast',
      intro: 'Correct a week when you know better.',
      submit: 'Adjust',
      done: 'The forecast is updated.',
      steps: [
        {
          name: 'Adjustment',
          schema: {
            fields: [
              {
                name: 'forecastName',
                label: 'Forecast name',
                type: 'text',
                required: true,
              },
              {
                name: 'weekConcerned',
                label: 'Week concerned',
                type: 'date',
                required: true,
              },
              {
                name: 'changeAmount',
                label: 'Change in amount',
                type: 'number',
                required: true,
                min: -10000000,
                max: 10000000,
              },
              { name: 'why', label: 'Why', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'runway',
      title: 'Runway',
      intro: 'How long the money lasts.',
      notes: [
        {
          heading: 'Worst case too',
          text: 'Plan for your largest customer paying a month late.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'add-an-expected-payment',
      title: 'Add an expected payment',
      intro: 'Note money you know will move.',
      submit: 'Add it',
      done: 'It is part of the forecast.',
      steps: [
        {
          name: 'Expected',
          schema: {
            fields: [
              {
                name: 'payerPayee',
                label: 'Payer or payee',
                type: 'text',
                required: true,
              },
              {
                name: 'dueDate',
                label: 'Due date',
                type: 'date',
                required: true,
              },
              {
                name: 'amountExpected',
                label: 'Amount expected',
                type: 'number',
                required: true,
                min: 0,
                max: 100000000,
              },
              {
                name: 'direction',
                label: 'Direction',
                type: 'choice',
                required: true,
                options: toOptions(['Coming in', 'Going out']),
              },
            ],
          },
        },
      ],
    },
  ],
);
