import { NOTIFICATION_VIEWS } from '@marketplace/entities/notification/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RenewalsDeskStore } from '@marketplace/insurance/renewals-desk/data-access';
import { COVER_VIEWS } from '@marketplace/entities/cover/ui';

/** Covers about to run out. */
export const routes = pagesOf(
  {
    domain: 'insurance/renewals-desk',
    access: 'permission',
    store: RenewalsDeskStore,
    views: COVER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'covers-due',
      title: 'Covers due',
      intro: 'What ends soon, and who hasn’t answered.',
    },
    {
      page: 'detail',
      name: 'renewal-offer',
      title: 'Renewal offer',
    },
    {
      page: 'ask',
      name: 'send-a-renewal-offer',
      title: 'Send a renewal offer',
      intro: 'Ask before the cover lapses.',
      submit: 'Send it',
      done: 'The holder has the offer.',
      steps: [
        {
          name: 'Offer',
          schema: {
            fields: [
              {
                name: 'coverNumber',
                label: 'Cover number',
                type: 'text',
                required: true,
              },
              {
                name: 'newPremium',
                label: 'New premium',
                type: 'number',
                required: true,
                min: 0,
                max: 10000,
              },
            ],
          },
        },
        {
          name: 'Timing',
          schema: {
            fields: [
              {
                name: 'validUntil',
                label: 'Valid until',
                type: 'date',
                required: true,
              },
              {
                name: 'noteHolder',
                label: 'Note to the holder',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'renewal-outcomes',
      title: 'Renewal outcomes',
      intro: 'Renewed, lapsed and why.',
      views: NOTIFICATION_VIEWS,
      all: 'notifications',
    },
    {
      page: 'settings',
      name: 'change-renewal-terms',
      title: 'Change renewal terms',
      intro: 'Decide how early we ask and how much prices may move.',
      submit: 'Save',
      done: 'New offers use these terms.',
      steps: [
        {
          name: 'Timing',
          schema: {
            fields: [
              {
                name: 'askDaysBefore',
                label: 'Ask days before the end',
                type: 'number',
                required: true,
                min: 7,
                max: 90,
              },
              {
                name: 'remindOnceMore',
                label: 'Remind once more',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Price',
          schema: {
            fields: [
              {
                name: 'largestIncreasePercent',
                label: 'Largest increase in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 50,
              },
            ],
          },
        },
      ],
    },
  ],
);
