import { pagesOf } from '@marketplace/core/kinds/feature';
import { RenterChecksStore } from '@marketplace/rentals/renter-checks/data-access';
import { CERTIFICATE_VIEWS } from '@marketplace/entities/certificate/ui';

/** Making sure the renter may drive or operate it. */
export const routes = pagesOf(
  {
    domain: 'rentals/renter-checks',
    access: 'signed-in',
    store: RenterChecksStore,
    views: CERTIFICATE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'renter-checks',
      title: 'Renter checks',
      intro: 'Licences and papers waiting to be looked at.',
    },
    {
      page: 'detail',
      name: 'renter-check',
      title: 'Renter check',
    },
    {
      page: 'ask',
      name: 'submit-renter-documents',
      title: 'Submit renter documents',
      intro: 'Send your licence and address once, and rent without delay.',
      submit: 'Submit them',
      done: 'Thank you. We check them within one working day.',
      about: 'user',
      steps: [
        {
          name: 'Renter',
          schema: {
            fields: [
              {
                name: 'nameLicence',
                label: 'Name on the licence',
                type: 'text',
                required: true,
              },
              {
                name: 'licenceNumber',
                label: 'Licence number',
                type: 'text',
                required: true,
              },
              {
                name: 'validUntil',
                label: 'Valid until',
                type: 'date',
                required: true,
              },
              {
                name: 'linkScan',
                label: 'Link to a scan',
                type: 'link',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'approval-rates',
      title: 'Approval rates',
      intro: 'How many renters pass, and why others do not.',
      notes: [
        {
          heading: 'Most refusals',
          text: 'An expired licence is the usual cause. Remind regular renters a month ahead.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'set-renter-requirements',
      title: 'Set renter requirements',
      intro: 'Decide what somebody must show before they rent.',
      submit: 'Save the rules',
      done: 'The rules are saved.',
      steps: [
        {
          name: 'Requirements',
          schema: {
            fields: [
              {
                name: 'youngestAge',
                label: 'Youngest age',
                type: 'number',
                min: 16,
                max: 99,
              },
              {
                name: 'yearsHoldingLicence',
                label: 'Years holding the licence',
                type: 'number',
                min: 0,
                max: 20,
              },
              {
                name: 'askProofAddress',
                label: 'Ask for proof of address',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
