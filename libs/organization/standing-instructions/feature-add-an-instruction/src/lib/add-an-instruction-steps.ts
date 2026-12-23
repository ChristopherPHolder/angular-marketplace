import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add an instruction” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add an instruction',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'area',
          label: 'Area',
          type: 'choice',
          required: true,
          options: toOptions(['Packing', 'Delivery', 'Billing', 'Labelling']),
        },
        {
          name: 'instruction',
          label: 'Instruction',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
