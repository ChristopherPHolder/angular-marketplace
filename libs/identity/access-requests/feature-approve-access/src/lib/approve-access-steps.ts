import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Approve access” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request',
    schema: {
      fields: [
        {
          name: 'requestNumber',
          label: 'Request number',
          type: 'text',
          required: true,
        },
        {
          name: 'decision',
          label: 'Decision',
          type: 'choice',
          required: true,
          options: toOptions(['Approve', 'Approve for less time', 'Refuse']),
        },
      ],
    },
  },
  {
    name: 'Note',
    schema: {
      fields: [
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
        { name: 'ends', label: 'Ends on', type: 'date' },
      ],
    },
  },
];
