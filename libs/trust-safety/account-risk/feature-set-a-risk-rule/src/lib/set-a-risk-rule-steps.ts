import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set a risk rule” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Pattern',
    schema: {
      fields: [
        { name: 'ruleName', label: 'Rule name', type: 'text', required: true },
        {
          name: 'signal',
          label: 'Signal',
          type: 'choice',
          required: true,
          options: toOptions([
            'Many failed sign-ins',
            'Shared device',
            'Sudden sales spike',
            'Chargebacks',
          ]),
        },
      ],
    },
  },
  {
    name: 'Reaction',
    schema: {
      fields: [
        {
          name: 'threshold',
          label: 'Threshold',
          type: 'number',
          required: true,
          min: 1,
          max: 1000,
        },
        {
          name: 'then',
          label: 'Then',
          type: 'choice',
          required: true,
          options: toOptions([
            'Flag it',
            'Ask for verification',
            'Block payouts',
          ]),
        },
      ],
    },
  },
];
