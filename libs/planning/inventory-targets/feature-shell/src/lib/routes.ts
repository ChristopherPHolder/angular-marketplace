import { pagesOf } from '@marketplace/core/kinds/feature';
import { InventoryTargetsStore } from '@marketplace/planning/inventory-targets/data-access';
import { GOAL_VIEWS } from '@marketplace/entities/goal/ui';

/** How much stock each item should have. */
export const routes = pagesOf(
  {
    domain: 'planning/inventory-targets',
    access: 'permission',
    store: InventoryTargetsStore,
    views: GOAL_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'stock-targets',
      title: 'Stock targets',
      intro: 'Targets by item and place.',
    },
    {
      page: 'detail',
      name: 'stock-target',
      title: 'Stock target',
    },
    {
      page: 'create',
      name: 'set-a-stock-target',
      title: 'Set a stock target',
      intro: 'Say how much should lie on the shelf.',
      submit: 'Set the target',
      done: 'The target is set.',
    },
    {
      page: 'overview',
      name: 'target-adherence',
      title: 'Target adherence',
      intro: 'Where stock sits above or below target.',
      notes: [
        {
          heading: 'Both ways cost',
          text: 'Too much ties up money, too little loses sales. Red in either direction.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'apply-targets-in-bulk',
      title: 'Apply targets in bulk',
      intro: 'Set the same rule for a whole group of items.',
      submit: 'Apply',
      done: 'The targets are applied.',
      steps: [
        {
          name: 'Rule',
          schema: {
            fields: [
              {
                name: 'categoryName',
                label: 'Category name',
                type: 'text',
                required: true,
              },
              {
                name: 'daysCover',
                label: 'Days of cover',
                type: 'number',
                required: true,
                min: 1,
                max: 365,
              },
              {
                name: 'overwriteExistingTargets',
                label: 'Overwrite existing targets',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
