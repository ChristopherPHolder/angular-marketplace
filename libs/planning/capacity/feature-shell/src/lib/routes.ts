import { pagesOf } from '@marketplace/core/kinds/feature';
import { CapacityStore } from '@marketplace/planning/capacity/data-access';
import { STORE_VIEWS } from '@marketplace/entities/store/ui';

/** Room and hands in warehouses and shops. */
export const routes = pagesOf(
  {
    domain: 'planning/capacity',
    access: 'permission',
    store: CapacityStore,
    views: STORE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'capacity-plans',
      title: 'Capacity plans',
      intro: 'Every site and how full it will be.',
    },
    {
      page: 'detail',
      name: 'capacity-plan',
      title: 'Capacity plan',
    },
    {
      page: 'ask',
      name: 'plan-warehouse-capacity',
      title: 'Plan warehouse capacity',
      intro: 'Say what a site can take in the coming months.',
      submit: 'Save the plan',
      done: 'The plan is saved.',
      steps: [
        {
          name: 'Site',
          schema: {
            fields: [
              {
                name: 'warehouseName',
                label: 'Warehouse name',
                type: 'text',
                required: true,
              },
              { name: 'month', label: 'Month', type: 'date', required: true },
              {
                name: 'palletPlaces',
                label: 'Pallet places',
                type: 'number',
                min: 0,
                max: 100000,
              },
              {
                name: 'staffHoursWeek',
                label: 'Staff hours a week',
                type: 'number',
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
      name: 'space-outlook',
      title: 'Space outlook',
      intro: 'When each site runs out of room.',
      notes: [
        {
          heading: 'Before the season',
          text: 'Racks fill in autumn. Book overflow while it is still cheap.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'reserve-overflow-space',
      title: 'Reserve overflow space',
      intro: 'Rent extra room for a peak.',
      submit: 'Reserve it',
      done: 'We ask for the space and confirm.',
      steps: [
        {
          name: 'Overflow',
          schema: {
            fields: [
              {
                name: 'nearWhichSite',
                label: 'Near which site?',
                type: 'text',
                required: true,
              },
              {
                name: 'fromDate',
                label: 'From date',
                type: 'date',
                required: true,
              },
              { name: 'date', label: 'To date', type: 'date', required: true },
              {
                name: 'palletsNeeded',
                label: 'Pallets needed',
                type: 'number',
                required: true,
                min: 1,
                max: 10000,
              },
            ],
          },
        },
      ],
    },
  ],
);
