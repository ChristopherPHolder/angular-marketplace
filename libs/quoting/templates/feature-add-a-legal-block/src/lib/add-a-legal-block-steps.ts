import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a legal block” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add a legal block',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          options: toOptions([
            'Terms',
            'Warranty',
            'Liability',
            'Data protection',
          ]),
        },
        {
          name: 'wording',
          label: 'Wording',
          type: 'long-text',
          required: true,
        },
        { name: 'approvedByLegal', label: 'Approved by legal', type: 'yes-no' },
      ],
    },
  },
];
