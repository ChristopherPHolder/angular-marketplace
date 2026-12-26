import { pagesOf } from '@marketplace/core/kinds/feature';
import { StocktakingStore } from '@marketplace/warehouse/stocktaking/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Counting what is really there. */
export const routes = pagesOf(
  {
    domain: 'warehouse/stocktaking',
    access: 'permission',
    store: StocktakingStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'stock-counts',
      title: 'Stock counts',
      intro: 'Counts that are planned, running or finished.',
      always: { kind: 'check' },
    },
    {
      page: 'ask',
      name: 'count-a-place',
      title: 'Count a place',
      intro: 'Count without looking at what the system says.',
      submit: 'Save the count',
      done: 'Saved. Differences appear in their own list.',
      steps: [
        {
          name: 'Place',
          schema: {
            fields: [
              {
                name: 'whichPlace',
                label: 'Which place',
                type: 'text',
                required: true,
              },
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Count',
          schema: {
            fields: [
              {
                name: 'manyAreThere',
                label: 'How many are there?',
                type: 'number',
                required: true,
                min: 0,
                max: 100000,
              },
              {
                name: 'anythingUnusual',
                label: 'Anything unusual',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'own-list',
      name: 'count-differences',
      title: 'Count differences',
      intro: 'Where the shelf and the system disagree.',
      columns: [
        { name: 'place', label: 'Place', type: 'text' },
        { name: 'item', label: 'Item', type: 'text' },
        { name: 'expected', label: 'Expected', type: 'number' },
        { name: 'counted', label: 'Counted', type: 'number' },
        { name: 'checked', label: 'Checked', type: 'yes' },
      ],
    },
  ],
);
