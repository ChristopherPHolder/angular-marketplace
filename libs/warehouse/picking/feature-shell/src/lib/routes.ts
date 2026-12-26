import { pagesOf } from '@marketplace/core/kinds/feature';
import { PickingStore } from '@marketplace/warehouse/picking/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Fetching what was ordered. */
export const routes = pagesOf(
  {
    domain: 'warehouse/picking',
    access: 'permission',
    store: PickingStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'pick-lists',
      title: 'Pick lists',
      intro: 'What waits to be fetched, the most urgent first.',
      always: { kind: 'prepare' },
    },
    {
      page: 'ask',
      name: 'pick-a-list',
      title: 'Pick a list',
      intro: 'Walk the places in order and tick what you take.',
      submit: 'Finish the list',
      done: 'Picked. The goods are ready for packing.',
      about: 'order',
      steps: [
        {
          name: 'The list',
          schema: {
            fields: [
              {
                name: 'numberList',
                label: 'Number of the list',
                type: 'text',
                required: true,
              },
              {
                name: 'boxTrolley',
                label: 'Your box or trolley',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Result',
          schema: {
            fields: [
              {
                name: 'pickedEverything',
                label: 'Picked everything',
                type: 'yes-no',
              },
              {
                name: 'wasMissing',
                label: 'What was missing',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
