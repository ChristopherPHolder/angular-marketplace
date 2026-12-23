import { FormStep } from '@marketplace/core/forms/util';

/** What “Substantiate a claim” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Substantiate a claim',
    schema: {
      fields: [
        {
          name: 'exactWording',
          label: 'Exact wording',
          type: 'text',
          required: true,
        },
        {
          name: 'evidenceLink',
          label: 'Evidence link',
          type: 'link',
          required: true,
        },
        {
          name: 'validUntil',
          label: 'Valid until',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
