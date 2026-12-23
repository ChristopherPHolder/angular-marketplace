import { FormStep } from '@marketplace/core/forms/util';

/** What “Upload spend data” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Upload spend data',
    schema: {
      fields: [
        {
          name: 'sourceSystem',
          label: 'Source system',
          type: 'text',
          required: true,
        },
        {
          name: 'linkFile',
          label: 'Link to the file',
          type: 'link',
          required: true,
        },
        {
          name: 'periodFrom',
          label: 'Period from',
          type: 'date',
          required: true,
        },
        { name: 'period', label: 'Period to', type: 'date', required: true },
      ],
    },
  },
];
