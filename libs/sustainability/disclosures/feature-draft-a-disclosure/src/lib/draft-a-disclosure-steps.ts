import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Draft a disclosure” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Draft a disclosure',
    schema: {
      fields: [
        {
          name: 'titleDisclosure',
          label: 'Title of the disclosure',
          type: 'text',
          required: true,
        },
        {
          name: 'reportingYear',
          label: 'Reporting year',
          type: 'number',
          required: true,
          min: 2000,
          max: 2100,
        },
        {
          name: 'framework',
          label: 'Framework',
          type: 'choice',
          required: true,
          options: toOptions([
            'European rules',
            'Global standard',
            'Voluntary',
          ]),
        },
      ],
    },
  },
];
