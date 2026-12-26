import { pagesOf } from '@marketplace/core/kinds/feature';
import { SpareSuppliesStore } from '@marketplace/facilities/spare-supplies/data-access';
import { REQUISITION_VIEWS } from '@marketplace/entities/requisition/ui';

/** Bulbs, soap and spare parts. */
export const routes = pagesOf(
  {
    domain: 'facilities/spare-supplies',
    access: 'permission',
    store: SpareSuppliesStore,
    views: REQUISITION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'facility-supplies',
      title: 'Facility supplies',
      intro: 'Requests for supplies and their state.',
    },
    {
      page: 'detail',
      name: 'supply-item',
      title: 'Supply item',
    },
    {
      page: 'create',
      name: 'request-supplies',
      title: 'Request supplies',
      intro: 'Ask for what the cupboard lacks.',
      submit: 'Send the request',
      done: 'Your request is with the approver.',
      about: 'listing',
    },
    {
      page: 'overview',
      name: 'supply-consumption',
      title: 'Supply consumption',
      intro: 'What gets used up, and how fast.',
      notes: [
        {
          heading: 'Two weeks',
          text: 'Keep a fortnight of the common things. More only gathers dust.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'reorder-supplies',
      title: 'Reorder supplies',
      intro: 'Top up what runs low.',
      submit: 'Reorder',
      done: 'The order is prepared.',
      steps: [
        {
          name: 'Reorder',
          schema: {
            fields: [
              {
                name: 'article',
                label: 'Article',
                type: 'text',
                required: true,
              },
              {
                name: 'quantity',
                label: 'Quantity',
                type: 'number',
                required: true,
                min: 1,
                max: 10000,
              },
              {
                name: 'deliver',
                label: 'Deliver to',
                type: 'text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
