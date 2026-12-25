import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { OnboardingProgramStore } from '@marketplace/seller-relations/onboarding-program/data-access';
import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';

/** New sellers on the way to their first sale. */
export const routes = pagesOf(
  {
    domain: 'seller-relations/onboarding-program',
    access: 'permission',
    store: OnboardingProgramStore,
    views: SELLER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sellers-onboarding',
      title: 'Sellers onboarding',
      intro: 'Sellers who joined and aren’t selling yet.',
    },
    {
      page: 'detail',
      name: 'onboarding-file',
      title: 'Onboarding file',
    },
    {
      page: 'settings',
      name: 'build-an-onboarding-checklist',
      title: 'Build an onboarding checklist',
      intro: 'Decide what has to happen before the first sale.',
      submit: 'Save the checklist',
      done: 'New sellers see these steps from now on.',
      steps: [
        {
          name: 'Steps',
          schema: {
            fields: [
              {
                name: 'verifyIdentity',
                label: 'Verify identity',
                type: 'yes-no',
              },
              {
                name: 'addBankDetails',
                label: 'Add bank details',
                type: 'yes-no',
              },
              {
                name: 'publishFirstListing',
                label: 'Publish a first listing',
                type: 'yes-no',
              },
              {
                name: 'setUpDelivery',
                label: 'Set up delivery',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Pace',
          schema: {
            fields: [
              {
                name: 'daysUntilReminder',
                label: 'Days until a reminder',
                type: 'number',
                min: 1,
                max: 30,
              },
              {
                name: 'extraStepWords',
                label: 'Extra step in your words',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'onboarding-speed',
      title: 'Onboarding speed',
      intro: 'Days from sign-up to first sale.',
    },
    {
      page: 'ask',
      name: 'unblock-a-seller',
      title: 'Unblock a seller',
      intro: 'Name what they are stuck on and who can help.',
      submit: 'Get them moving',
      done: 'A colleague takes it up and the seller hears from us.',
      steps: [
        {
          name: 'Seller',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              {
                name: 'stuck',
                label: 'Stuck on',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Verification',
                  'Bank details',
                  'Listing upload',
                  'Delivery setup',
                  'Tax data',
                ]),
              },
            ],
          },
        },
        {
          name: 'Help',
          schema: {
            fields: [
              {
                name: 'knowSoFar',
                label: 'What you know so far',
                type: 'long-text',
                required: true,
              },
              { name: 'callThem', label: 'Call them', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
