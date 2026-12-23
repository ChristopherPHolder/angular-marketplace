import { FormStep } from '@marketplace/core/forms/util';

/** What “Record a certification” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Record a certification',
    schema: {
      fields: [
        { name: 'holder', label: 'Holder', type: 'text', required: true },
        {
          name: 'certificateTitle',
          label: 'Certificate title',
          type: 'text',
          required: true,
        },
        { name: 'expires', label: 'Expires', type: 'date' },
        { name: 'scanLink', label: 'Scan link', type: 'link' },
      ],
    },
  },
];
