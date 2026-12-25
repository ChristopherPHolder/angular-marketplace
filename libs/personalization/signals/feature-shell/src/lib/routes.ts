import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SignalsStore } from '@marketplace/personalization/signals/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** What behaviour tells us. */
export const routes = pagesOf(
  {
    domain: 'personalization/signals',
    access: 'permission',
    store: SignalsStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'behavior-signals',
      title: 'Behavior signals',
      intro: 'The signals we collect.',
    },
    {
      page: 'detail',
      name: 'behavior-signal',
      title: 'Behavior signal',
    },
    {
      page: 'ask',
      name: 'add-a-signal',
      title: 'Add a signal',
      intro: 'Name the behaviour and why it helps the visitor.',
      submit: 'Add it',
      done: 'The signal is collected from today, for those who agreed.',
      about: 'user',
      steps: [
        {
          name: 'Signal',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'comesFrom',
                label: 'Comes from',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Views',
                  'Searches',
                  'Purchases',
                  'Saved items',
                ]),
              },
            ],
          },
        },
        {
          name: 'Care',
          schema: {
            fields: [
              {
                name: 'used',
                label: 'What it is used for',
                type: 'long-text',
                required: true,
              },
              {
                name: 'keepManyDays',
                label: 'Keep for how many days',
                type: 'number',
                min: 1,
                max: 730,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'signal-coverage',
      title: 'Signal coverage',
      intro: 'For how many visitors each signal exists.',
    },
    {
      page: 'settings',
      name: 'weigh-signals',
      title: 'Weigh signals',
      intro: 'A purchase says more than a glance.',
      submit: 'Save the weights',
      done: 'Recommendations use the new weights.',
      steps: [
        {
          name: 'Weights',
          schema: {
            fields: [
              {
                name: 'weightViews',
                label: 'Weight of views',
                type: 'number',
                min: 0,
                max: 100,
              },
              {
                name: 'weightSavedItems',
                label: 'Weight of saved items',
                type: 'number',
                min: 0,
                max: 100,
              },
              {
                name: 'weightPurchases',
                label: 'Weight of purchases',
                type: 'number',
                min: 0,
                max: 100,
              },
            ],
          },
        },
        {
          name: 'Time',
          schema: {
            fields: [
              {
                name: 'daysUntilSignal',
                label: 'Days until a signal counts half',
                type: 'number',
                min: 1,
                max: 365,
              },
            ],
          },
        },
      ],
    },
  ],
);
