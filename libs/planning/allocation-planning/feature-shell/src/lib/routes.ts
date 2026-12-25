import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AllocationPlanningStore } from '@marketplace/planning/allocation-planning/data-access';
import { STOCK_ITEM_VIEWS } from '@marketplace/entities/stock-item/ui';

/** Deciding which shop gets how much. */
export const routes = pagesOf(
  {
    domain: 'planning/allocation-planning',
    access: 'permission',
    store: AllocationPlanningStore,
    views: STOCK_ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'store-allocations',
      title: 'Store allocations',
      intro: 'What each shop holds.',
    },
    {
      page: 'detail',
      name: 'store-allocation',
      title: 'Store allocation',
    },
    {
      page: 'ask',
      name: 'plan-a-store-allocation',
      title: 'Plan a store allocation',
      intro: 'Split a delivery between shops.',
      submit: 'Plan it',
      done: 'The allocation is planned.',
      steps: [
        {
          name: 'Split',
          schema: {
            fields: [
              {
                name: 'itemAllocate',
                label: 'Item to allocate',
                type: 'text',
                required: true,
              },
              {
                name: 'unitsAvailable',
                label: 'Units available',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              {
                name: 'shareBy',
                label: 'Share by',
                type: 'choice',
                options: toOptions(['Past sales', 'Equal parts', 'Shop size']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'allocation-balance',
      title: 'Allocation balance',
      intro: 'Where stock is piling up and where it is short.',
      notes: [
        {
          heading: 'Move before you buy',
          text: 'Another shop may have what this one lacks.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'transfer-between-stores',
      title: 'Transfer between stores',
      intro: 'Send goods from a shop with too much.',
      submit: 'Order the transfer',
      done: 'The transfer is ordered.',
      steps: [
        {
          name: 'Transfer',
          schema: {
            fields: [
              {
                name: 'itemMoving',
                label: 'Item moving',
                type: 'text',
                required: true,
              },
              {
                name: 'sendingShop',
                label: 'Sending shop',
                type: 'text',
                required: true,
              },
              {
                name: 'receivingShop',
                label: 'Receiving shop',
                type: 'text',
                required: true,
              },
              {
                name: 'manyUnits',
                label: 'How many units',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
            ],
          },
        },
      ],
    },
  ],
);
