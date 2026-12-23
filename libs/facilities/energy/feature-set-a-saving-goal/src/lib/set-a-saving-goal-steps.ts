import { FormStep } from '@marketplace/core/forms/util';

/** What “Set a saving goal” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set a saving goal',
    schema: {
      fields: [
        { name: 'site', label: 'Site', type: 'text', required: true },
        {
          name: 'cutPercent',
          label: 'Cut in percent',
          type: 'number',
          required: true,
          min: 1,
          max: 90,
        },
        { name: 'reachBy', label: 'Reach it by', type: 'date', required: true },
      ],
    },
  },
];
