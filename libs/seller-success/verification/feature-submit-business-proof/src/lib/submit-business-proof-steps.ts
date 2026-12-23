import { FormStep } from '@marketplace/core/forms/util';
import { CERTIFICATE_KIND_OPTIONS } from '@marketplace/entities/certificate/model';

/** What “Submit business proof” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'holder', label: 'Issued to', type: 'text', required: true },
        { name: 'issuer', label: 'Issued by', type: 'text', required: true },
        { name: 'fileName', label: 'File', type: 'text' },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...CERTIFICATE_KIND_OPTIONS],
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        { name: 'issuedAt', label: 'Issued', type: 'date', required: true },
        { name: 'expiresAt', label: 'Expires', type: 'date', required: true },
      ],
    },
  },
];
