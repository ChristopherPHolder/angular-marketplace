import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { LateReturnsStore } from '@marketplace/rentals/late-returns/data-access';
import { RENTAL_VIEWS } from '@marketplace/entities/rental/ui';

/** Rentals that should be back and are not. */
export const routes = pagesOf(
  {
    domain: 'rentals/late-returns',
    access: 'signed-in',
    store: LateReturnsStore,
    views: RENTAL_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'late-rentals',
      title: 'Late rentals',
      intro: 'What is overdue, longest first.',
    },
    {
      page: 'detail',
      name: 'late-case',
      title: 'Late case',
    },
    {
      page: 'ask',
      name: 'send-a-late-reminder',
      title: 'Send a late reminder',
      intro: 'A friendly word usually brings things back the same day.',
      submit: 'Send the reminder',
      done: 'The reminder is out.',
      steps: [
        {
          name: 'Reminder',
          schema: {
            fields: [
              {
                name: 'rentalLateReturn',
                label: 'Rental with the late return',
                type: 'text',
                required: true,
              },
              {
                name: 'reachRenter',
                label: 'How to reach the renter',
                type: 'choice',
                required: true,
                options: toOptions(['E-mail', 'Text message', 'Phone']),
              },
              { name: 'message', label: 'Your message', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'lateness-trends',
      title: 'Lateness trends',
      intro: 'When and where returns run late.',
      notes: [
        {
          heading: 'Look at the day',
          text: 'Returns due on a Sunday evening run late more often. Move them to Monday morning.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'waive-a-late-fee',
      title: 'Waive a late fee',
      intro: 'Let it go when there was a good reason.',
      submit: 'Waive the fee',
      done: 'The fee is dropped.',
      steps: [
        {
          name: 'Waiver',
          schema: {
            fields: [
              {
                name: 'lateRentalNumber',
                label: 'Late rental number',
                type: 'text',
                required: true,
              },
              {
                name: 'whyNoFee',
                label: 'Why no fee?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Our mistake',
                  'Illness',
                  'Traffic or weather',
                  'Loyal customer',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
