import { FormStep } from '@marketplace/core/forms/util';

/** What “Add seasonal prices” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add seasonal prices',
    schema: {
      fields: [
        {
          name: 'nameSeason',
          label: 'Name of the season',
          type: 'text',
          required: true,
        },
        { name: 'firstDay', label: 'First day', type: 'date', required: true },
        { name: 'lastDay', label: 'Last day', type: 'date', required: true },
        {
          name: 'changePercent',
          label: 'Change in percent',
          type: 'number',
          required: true,
          min: -50,
          max: 200,
        },
      ],
    },
  },
];
