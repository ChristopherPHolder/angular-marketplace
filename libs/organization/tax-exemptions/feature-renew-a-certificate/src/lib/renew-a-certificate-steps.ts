import { FormStep } from '@marketplace/core/forms/util';
import { CERTIFICATE_KIND_OPTIONS } from '@marketplace/entities/certificate/model';

/** What “Renew a certificate” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Renew a certificate',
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
        { name: 'issuedAt', label: 'Issued', type: 'date', required: true },
        { name: 'expiresAt', label: 'Expires', type: 'date', required: true },
      ],
    },
  },
];
