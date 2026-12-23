import { FormStep } from '@marketplace/core/forms/util';

/** What “Report progress” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Report progress',
    schema: {
      fields: [
        {
          name: 'initiativeName',
          label: 'Initiative name',
          type: 'text',
          required: true,
        },
        {
          name: 'percentDone',
          label: 'Percent done',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
        {
          name: 'helpedHindered',
          label: 'What helped or hindered',
          type: 'long-text',
        },
      ],
    },
  },
];
