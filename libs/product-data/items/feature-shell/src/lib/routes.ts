import { pagesOf } from '@marketplace/core/kinds/feature';
import { ItemsStore } from '@marketplace/product-data/items/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** The catalogue. */
export const routes = pagesOf(
  {
    domain: 'product-data/items',
    access: 'permission',
    store: ItemsStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'items',
      title: 'Items',
      intro: 'Every item, how complete it is and when it changed.',
    },
    {
      page: 'detail',
      name: 'item',
      title: 'Item',
    },
    {
      page: 'change',
      name: 'edit-an-item',
      title: 'Edit an item',
      intro: 'A good name says what it is, not how great it is.',
      submit: 'Save the item',
      done: 'Saved. It goes out to the shop with the next update.',
    },
  ],
);
