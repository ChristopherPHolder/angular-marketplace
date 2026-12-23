import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Tune a signal” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Tune a signal',
    schema: {
      fields: [
        {
          name: 'signalName',
          label: 'Signal name',
          type: 'text',
          required: true,
        },
        {
          name: 'thresholdScore',
          label: 'Threshold score',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
        {
          name: 'then',
          label: 'Then',
          type: 'choice',
          required: true,
          options: toOptions(['Note it', 'Ask for proof', 'Hold for review']),
        },
      ],
    },
  },
];
