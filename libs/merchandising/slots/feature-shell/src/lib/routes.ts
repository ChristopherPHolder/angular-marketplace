import { toOptions } from '@marketplace/core/forms/util';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SlotsStore } from '@marketplace/merchandising/slots/data-access';
import { PROMOTION_VIEWS } from '@marketplace/entities/promotion/ui';

/** Places on the storefront that somebody books for a while. */
export const routes = pagesOf(
  {
    domain: 'merchandising/slots',
    access: 'permission',
    store: SlotsStore,
    views: PROMOTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'promotional-slots',
      title: 'Promotional slots',
      intro: 'What is booked, what is free, and until when.',
    },
    {
      page: 'detail',
      name: 'promotional-slot',
      title: 'Promotional slot',
    },
    {
      page: 'ask',
      name: 'book-a-slot',
      title: 'Book a slot',
      intro: 'Take a place on the storefront for your promotion.',
      submit: 'Book it',
      done: 'The slot is reserved for you.',
      steps: [
        {
          name: 'Slot',
          schema: {
            fields: [
              {
                name: 'whichPlace',
                label: 'Which place',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Hero banner',
                  'Category strip',
                  'Search top',
                  'Checkout tile',
                ]),
              },
              { name: 'from', label: 'From', type: 'date', required: true },
              { name: 'until', label: 'Until', type: 'date', required: true },
            ],
          },
        },
        {
          name: 'Content',
          schema: {
            fields: [
              {
                name: 'promotionCode',
                label: 'Promotion code',
                type: 'text',
                required: true,
              },
              {
                name: 'noteTeam',
                label: 'Note for the team',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'slot-yield',
      title: 'Slot yield',
      intro: 'What each place earned for every day it was booked.',
      views: PLAN_VIEWS,
      all: 'plans',
    },
    {
      page: 'ask',
      name: 'price-a-slot',
      title: 'Price a slot',
      intro: 'Say what a place costs per day.',
      submit: 'Set the price',
      done: 'The price applies to new bookings.',
      steps: [
        {
          name: 'Price',
          schema: {
            fields: [
              {
                name: 'whichPlace',
                label: 'Which place',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Hero banner',
                  'Category strip',
                  'Search top',
                  'Checkout tile',
                ]),
              },
              {
                name: 'pricePerDay',
                label: 'Price per day',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
              { name: 'validFrom', label: 'Valid from', type: 'date' },
            ],
          },
        },
        {
          name: 'Peaks',
          schema: {
            fields: [
              {
                name: 'surchargePeakWeeks',
                label: 'Surcharge in peak weeks in percent',
                type: 'number',
                min: 0,
                max: 200,
              },
            ],
          },
        },
      ],
    },
  ],
);
