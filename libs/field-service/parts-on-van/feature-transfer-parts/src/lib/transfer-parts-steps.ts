import { FormStep } from '@marketplace/core/forms/util';

/** What “Transfer parts” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Transfer parts',
    schema: {
      fields: [
        { name: 'fromVan', label: 'From van', type: 'text', required: true },
        { name: 'van', label: 'To van', type: 'text', required: true },
        { name: 'part', label: 'Part', type: 'text', required: true },
        {
          name: 'many',
          label: 'How many',
          type: 'number',
          required: true,
          min: 1,
          max: 1000,
        },
      ],
    },
  },
];
