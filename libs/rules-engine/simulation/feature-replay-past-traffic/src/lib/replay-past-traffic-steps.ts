import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Replay past traffic” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Traffic',
    schema: {
      fields: [
        { name: 'whichDay', label: 'Which day', type: 'date', required: true },
        { name: 'ruleSet', label: 'Rule set', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Speed',
    schema: {
      fields: [
        {
          name: 'speed',
          label: 'Speed',
          type: 'choice',
          required: true,
          options: toOptions([
            'Real time',
            'Ten times faster',
            'As fast as possible',
          ]),
        },
      ],
    },
  },
];
