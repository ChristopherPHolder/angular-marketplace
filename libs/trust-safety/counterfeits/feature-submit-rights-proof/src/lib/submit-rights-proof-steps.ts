import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Submit rights proof” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Right',
    schema: {
      fields: [
        {
          name: 'brandWork',
          label: 'Brand or work',
          type: 'text',
          required: true,
        },
        {
          name: 'kindRight',
          label: 'Kind of right',
          type: 'choice',
          required: true,
          options: toOptions(['Trademark', 'Design', 'Patent', 'Copyright']),
        },
      ],
    },
  },
  {
    name: 'Proof',
    schema: {
      fields: [
        {
          name: 'registrationNumber',
          label: 'Registration number',
          type: 'text',
          required: true,
        },
        {
          name: 'linkCertificate',
          label: 'Link to the certificate',
          type: 'link',
          required: true,
        },
        { name: 'validUntil', label: 'Valid until', type: 'date' },
      ],
    },
  },
];
