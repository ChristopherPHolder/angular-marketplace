import { FormStep } from '@marketplace/core/forms/util';

/** What “Submit renter documents” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Submit renter documents',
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
];
