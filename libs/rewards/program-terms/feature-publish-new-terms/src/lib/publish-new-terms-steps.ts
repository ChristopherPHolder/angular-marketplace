import { FormStep } from '@marketplace/core/forms/util';

/** What “Publish new terms” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Terms',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'textTerms',
          label: 'Text of the terms',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Start',
    schema: {
      fields: [
        {
          name: 'forceFrom',
          label: 'In force from',
          type: 'date',
          required: true,
        },
        {
          name: 'acceptanceNeeded',
          label: 'Acceptance needed',
          type: 'yes-no',
        },
      ],
    },
  },
];
