import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CircularStore } from '@marketplace/sustainability/circular/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** Taking used goods back and selling them again. */
export const routes = pagesOf(
  {
    domain: 'sustainability/circular',
    access: 'permission',
    store: CircularStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'trade-in-offers',
      title: 'Trade-in offers',
      intro: 'Trade-ins and the orders that came of them.',
    },
    {
      page: 'detail',
      name: 'trade-in-offer',
      title: 'Trade-in offer',
    },
    {
      page: 'ask',
      name: 'make-a-trade-in-offer',
      title: 'Make a trade-in offer',
      intro: 'Put a price on something a customer wants to give back.',
      submit: 'Send the offer',
      done: 'The offer is sent.',
      about: 'order',
      steps: [
        {
          name: 'Trade-in',
          schema: {
            fields: [
              {
                name: 'customerName',
                label: 'Customer name',
                type: 'text',
                required: true,
              },
              {
                name: 'theyBringBack',
                label: 'What they bring back',
                type: 'text',
                required: true,
              },
              {
                name: 'creditOffered',
                label: 'Credit offered',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
              { name: 'validUntil', label: 'Valid until', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'circular-revenue',
      title: 'Circular revenue',
      intro: 'Money made from goods on their second life.',
      notes: [
        {
          heading: 'Grade honestly',
          text: 'A buyer forgives wear that was described.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'accept-a-traded-item',
      title: 'Accept a traded item',
      intro: 'Check what arrived and give the credit.',
      submit: 'Accept it',
      done: 'The item is taken in.',
      about: 'order',
      steps: [
        {
          name: 'Intake',
          schema: {
            fields: [
              {
                name: 'offerReference',
                label: 'Offer reference',
                type: 'text',
                required: true,
              },
              {
                name: 'conditionArrival',
                label: 'Condition on arrival',
                type: 'choice',
                required: true,
                options: toOptions(['Like new', 'Good', 'Worn', 'Broken']),
              },
              {
                name: 'notesItem',
                label: 'Notes on the item',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
