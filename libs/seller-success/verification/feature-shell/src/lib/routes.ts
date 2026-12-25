import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { VerificationStore } from '@marketplace/seller-success/verification/data-access';
import { CERTIFICATE_VIEWS } from '@marketplace/entities/certificate/ui';

/** Proving who you are before you get paid. */
export const routes = pagesOf(
  {
    domain: 'seller-success/verification',
    access: 'signed-in',
    store: VerificationStore,
    views: CERTIFICATE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'verification-steps',
      title: 'Verification steps',
      intro: 'What still needs proof.',
    },
    {
      page: 'detail',
      name: 'verification-step',
      title: 'Verification step',
    },
    {
      page: 'create',
      name: 'submit-business-proof',
      title: 'Submit business proof',
      intro: 'Upload a document that proves your business.',
      submit: 'Submit it',
      done: 'Received. We check it within two days.',
    },
    {
      page: 'overview',
      name: 'verification-progress',
      title: 'Verification progress',
      intro: 'How far you are and what holds payouts.',
      views: SELLER_VIEWS,
      all: 'sellers',
      notes: [
        {
          heading: 'Clear scans',
          text: 'Blurred documents are the most common reason for a refusal.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'update-ownership-details',
      title: 'Update ownership details',
      intro: 'Tell us who owns the business.',
      submit: 'Send the details',
      done: 'Received. Payouts continue after the check.',
      steps: [
        {
          name: 'Owner',
          schema: {
            fields: [
              {
                name: 'fullName',
                label: 'Full name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'dateBirth',
                label: 'Date of birth',
                type: 'date',
                required: true,
              },
              {
                name: 'sharePercent',
                label: 'Share in percent',
                type: 'number',
                required: true,
                min: 1,
                max: 100,
              },
              {
                name: 'countryResidence',
                label: 'Country of residence',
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
