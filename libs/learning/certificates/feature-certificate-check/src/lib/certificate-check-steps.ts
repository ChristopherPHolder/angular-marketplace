import { FormStep } from '@marketplace/core/forms/util';

/** What “Certificate check” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Certificate check',
    schema: {
      fields: [
        {
          name: 'numberCertificate',
          label: 'Number on the certificate',
          type: 'text',
          required: true,
        },
        { name: 'name', label: 'Name on it', type: 'text', required: true },
      ],
    },
  },
];
