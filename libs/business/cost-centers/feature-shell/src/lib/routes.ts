import { pagesOf } from '@marketplace/core/kinds/feature';
import { CostCentersStore } from '@marketplace/business/cost-centers/data-access';

/** Where costs belong. */
export const routes = pagesOf(
  {
    domain: 'business/cost-centers',
    access: 'signed-in',
    store: CostCentersStore,
  },
  [
    {
      page: 'own-list',
      name: 'cost-centers',
      title: 'Cost centers',
      intro: 'Where each purchase is booked.',
      columns: [
        { name: 'costCenter', label: 'Cost center', type: 'text' },
        { name: 'number', label: 'Number', type: 'number' },
        { name: 'owner', label: 'Owner', type: 'text' },
        { name: 'active', label: 'Active', type: 'yes' },
      ],
    },
    {
      page: 'settings',
      name: 'edit-a-cost-center',
      title: 'Edit a cost center',
      intro: 'Name it, give it a number and an owner.',
      submit: 'Save',
      done: 'Saved. New orders use it.',
      steps: [
        {
          name: 'Cost center',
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
                name: 'number',
                label: 'Number',
                type: 'number',
                required: true,
                min: 1000,
                max: 9999,
              },
              { name: 'owner', label: 'Owner', type: 'text', required: true },
            ],
          },
        },
        {
          name: 'Limits',
          schema: {
            fields: [
              {
                name: 'warnPercent',
                label: 'Warn at percent',
                type: 'number',
                min: 50,
                max: 100,
              },
              {
                name: 'openNewOrders',
                label: 'Open for new orders',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
