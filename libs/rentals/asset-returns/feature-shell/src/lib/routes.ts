import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AssetReturnsStore } from '@marketplace/rentals/asset-returns/data-access';
import { RENTAL_VIEWS } from '@marketplace/entities/rental/ui';

/** Checking assets back in and getting them ready. */
export const routes = pagesOf(
  {
    domain: 'rentals/asset-returns',
    access: 'signed-in',
    store: AssetReturnsStore,
    views: RENTAL_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'assets-to-check-in',
      title: 'Assets to check in',
      intro: 'What is due back and not yet looked at.',
    },
    {
      page: 'detail',
      name: 'check-in-record',
      title: 'Check-in record',
    },
    {
      page: 'ask',
      name: 'check-in-an-asset',
      title: 'Check in an asset',
      intro: 'Look over the asset and close the rental.',
      submit: 'Check it in',
      done: 'It is back in.',
      steps: [
        {
          name: 'Check-in',
          schema: {
            fields: [
              {
                name: 'rentalBeingClosed',
                label: 'Rental being closed',
                type: 'text',
                required: true,
              },
              {
                name: 'meterReturn',
                label: 'Meter at return',
                type: 'number',
                min: 0,
                max: 1000000,
              },
              {
                name: 'state',
                label: 'State',
                type: 'choice',
                required: true,
                options: toOptions(['Fine', 'Needs cleaning', 'Damaged']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'turnaround-time',
      title: 'Turnaround time',
      intro: 'How long from return until it can go out again.',
      notes: [
        {
          heading: 'The slow step',
          text: 'Cleaning is usually where assets wait. Book it at the time of the return.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'schedule-cleaning',
      title: 'Schedule cleaning',
      intro: 'Get an asset ready for the next renter.',
      submit: 'Book the cleaning',
      done: 'The cleaning is on the list.',
      steps: [
        {
          name: 'Cleaning',
          schema: {
            fields: [
              {
                name: 'assetClean',
                label: 'Asset to clean',
                type: 'text',
                required: true,
              },
              {
                name: 'neededBy',
                label: 'Needed by',
                type: 'date',
                required: true,
              },
              {
                name: 'thorough',
                label: 'How thorough?',
                type: 'choice',
                options: toOptions(['Quick wipe', 'Full clean', 'Deep clean']),
              },
            ],
          },
        },
      ],
    },
  ],
);
