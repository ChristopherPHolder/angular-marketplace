import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PreSeasonStore } from '@marketplace/wholesale/pre-season/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** Orders placed months before the goods exist. */
export const routes = pagesOf(
  {
    domain: 'wholesale/pre-season',
    access: 'permission',
    store: PreSeasonStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'season-orders',
      title: 'Season orders',
      intro: 'What dealers committed to for the coming season.',
    },
    {
      page: 'detail',
      name: 'season-order',
      title: 'Season order',
    },
    {
      page: 'ask',
      name: 'book-a-season-order',
      title: 'Book a season order',
      intro: 'Order early and be served first.',
      submit: 'Book it',
      done: 'Your season order is booked. You can amend it until the cut-off.',
      about: 'order',
      steps: [
        {
          name: 'Season',
          schema: {
            fields: [
              {
                name: 'season',
                label: 'Season',
                type: 'choice',
                required: true,
                options: toOptions(['Spring', 'Summer', 'Autumn', 'Winter']),
              },
              {
                name: 'dealerNumber',
                label: 'Dealer number',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Quantities',
          schema: {
            fields: [
              {
                name: 'articlesQuantities',
                label: 'Articles and quantities',
                type: 'long-text',
                required: true,
              },
              { name: 'firstDelivery', label: 'First delivery', type: 'date' },
              {
                name: 'splitIntoMany',
                label: 'Split into how many drops',
                type: 'number',
                min: 1,
                max: 6,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'booking-progress',
      title: 'Booking progress',
      intro: 'Booked against planned, product group by product group.',
    },
    {
      page: 'ask',
      name: 'amend-before-cut-off',
      title: 'Amend before cut-off',
      intro: 'Quantities can move until production starts.',
      submit: 'Send the change',
      done: 'The change is recorded on your season order.',
      about: 'order',
      steps: [
        {
          name: 'Order',
          schema: {
            fields: [
              {
                name: 'seasonOrderNumber',
                label: 'Season order number',
                type: 'text',
                required: true,
              },
              {
                name: 'changes',
                label: 'What changes',
                type: 'choice',
                required: true,
                options: toOptions([
                  'More units',
                  'Fewer units',
                  'Other variants',
                  'Other delivery date',
                ]),
              },
            ],
          },
        },
        {
          name: 'Details',
          schema: {
            fields: [
              {
                name: 'describeChange',
                label: 'Describe the change',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
