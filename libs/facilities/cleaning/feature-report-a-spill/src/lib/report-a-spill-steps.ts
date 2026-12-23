import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Report a spill” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Report a spill',
    schema: {
      fields: [
        { name: 'where', label: 'Where is it?', type: 'text', required: true },
        {
          name: 'whatIsIt',
          label: 'What is it?',
          type: 'choice',
          required: true,
          options: toOptions(['Water', 'Oil', 'Chemical', 'Food', 'Other']),
        },
        {
          name: 'areaClosedOff',
          label: 'Is the area closed off',
          type: 'yes-no',
        },
      ],
    },
  },
];
