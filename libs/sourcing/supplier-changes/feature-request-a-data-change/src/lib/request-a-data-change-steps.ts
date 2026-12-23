import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Request a data change” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request a data change',
    schema: {
      fields: [
        { name: 'supplier', label: 'Supplier', type: 'text', required: true },
        {
          name: 'changes',
          label: 'What changes?',
          type: 'choice',
          required: true,
          options: toOptions([
            'Address',
            'Contact',
            'Bank details',
            'Tax number',
          ]),
        },
        {
          name: 'newValue',
          label: 'New value',
          type: 'long-text',
          required: true,
        },
        { name: 'proofLink', label: 'Proof link', type: 'link' },
      ],
    },
  },
];
