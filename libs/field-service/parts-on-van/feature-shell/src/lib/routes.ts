import { pagesOf } from '@marketplace/core/kinds/feature';
import { PartsOnVanStore } from '@marketplace/field-service/parts-on-van/data-access';
import { STOCK_ITEM_VIEWS } from '@marketplace/entities/stock-item/ui';

/** What each van carries. */
export const routes = pagesOf(
  {
    domain: 'field-service/parts-on-van',
    access: 'signed-in',
    store: PartsOnVanStore,
    views: STOCK_ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'van-stock',
      title: 'Van stock',
      intro: 'Parts in the vans.',
    },
    {
      page: 'detail',
      name: 'van-stock-record',
      title: 'Van stock record',
    },
    {
      page: 'ask',
      name: 'restock-a-van',
      title: 'Restock a van',
      intro: 'Fill a van before its next round.',
      submit: 'Restock',
      done: 'The parts are being picked.',
      steps: [
        {
          name: 'Restock',
          schema: {
            fields: [
              {
                name: 'vanPlate',
                label: 'Van plate',
                type: 'text',
                required: true,
              },
              {
                name: 'partsNeeded',
                label: 'Parts needed',
                type: 'long-text',
                required: true,
              },
              { name: 'readyBy', label: 'Ready by', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'parts-usage',
      title: 'Parts usage',
      intro: 'Which parts go fastest.',
      notes: [
        {
          heading: 'Fewer kinds',
          text: 'A van full of rare parts has no room for common ones.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'transfer-parts',
      title: 'Transfer parts',
      intro: 'Pass parts from one van to another.',
      submit: 'Transfer',
      done: 'The transfer is recorded.',
      steps: [
        {
          name: 'Transfer',
          schema: {
            fields: [
              {
                name: 'fromVan',
                label: 'From van',
                type: 'text',
                required: true,
              },
              { name: 'van', label: 'To van', type: 'text', required: true },
              { name: 'part', label: 'Part', type: 'text', required: true },
              {
                name: 'many',
                label: 'How many',
                type: 'number',
                required: true,
                min: 1,
                max: 1000,
              },
            ],
          },
        },
      ],
    },
  ],
);
