import { FormStep } from '@marketplace/core/forms/util';

/** What “Repair a message” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Message',
    schema: {
      fields: [
        {
          name: 'messageNumber',
          label: 'Message number',
          type: 'text',
          required: true,
        },
        {
          name: 'correctedContent',
          label: 'Corrected content',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Note',
    schema: {
      fields: [
        {
          name: 'wasWrong',
          label: 'What was wrong',
          type: 'text',
          required: true,
        },
        { name: 'fixMappingToo', label: 'Fix the mapping too', type: 'yes-no' },
      ],
    },
  },
];
