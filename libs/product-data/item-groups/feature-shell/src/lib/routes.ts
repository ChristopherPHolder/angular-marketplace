import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ItemGroupsStore } from '@marketplace/product-data/item-groups/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Items that belong together. */
export const routes = pagesOf(
  {
    domain: 'product-data/item-groups',
    access: 'permission',
    store: ItemGroupsStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'item-groups',
      title: 'Item groups',
      intro: 'Sets and families that are sold together.',
      always: { kind: 'set' },
    },
    {
      page: 'detail',
      name: 'item-group',
      title: 'Item group',
    },
    {
      page: 'ask',
      name: 'build-an-item-group',
      title: 'Build an item group',
      intro: 'Group what people look for together.',
      submit: 'Build the group',
      done: 'Built. You can add more items later.',
      steps: [
        {
          name: 'Group',
          schema: {
            fields: [
              {
                name: 'nameGroup',
                label: 'Name of the group',
                type: 'text',
                required: true,
              },
              {
                name: 'kindGroup',
                label: 'Kind of group',
                type: 'choice',
                required: true,
                options: toOptions(['Set', 'Family', 'Spare parts']),
              },
            ],
          },
        },
        {
          name: 'Items',
          schema: {
            fields: [
              {
                name: 'itemNumbers',
                label: 'Item numbers',
                type: 'long-text',
                required: true,
              },
              {
                name: 'whichOneComes',
                label: 'Which one comes first',
                type: 'text',
              },
            ],
          },
        },
      ],
    },
  ],
);
