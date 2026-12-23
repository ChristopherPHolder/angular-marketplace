import { FormStep } from '@marketplace/core/forms/util';

/** What “Assign a data point” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assign a data point',
    schema: {
      fields: [
        {
          name: 'figureWanted',
          label: 'Figure wanted',
          type: 'text',
          required: true,
        },
        {
          name: 'personWhoProvides',
          label: 'Person who provides it',
          type: 'text',
          required: true,
        },
        { name: 'due', label: 'Due on', type: 'date', required: true },
      ],
    },
  },
];
