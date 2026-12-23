import { FormStep } from '@marketplace/core/forms/util';

/** What “Propose an award” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Propose an award',
    schema: {
      fields: [
        {
          name: 'eventName',
          label: 'Event name',
          type: 'text',
          required: true,
        },
        {
          name: 'winningSupplier',
          label: 'Winning supplier',
          type: 'text',
          required: true,
        },
        {
          name: 'contractValue',
          label: 'Contract value',
          type: 'number',
          required: true,
          min: 0,
          max: 100000000,
        },
        {
          name: 'reasoning',
          label: 'Reasoning',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
