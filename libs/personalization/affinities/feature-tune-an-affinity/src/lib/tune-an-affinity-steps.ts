import { FormStep } from '@marketplace/core/forms/util';

/** What “Tune an affinity” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Tune an affinity',
    schema: {
      fields: [
        { name: 'category', label: 'Category', type: 'text', required: true },
        {
          name: 'relatedCategory',
          label: 'Related category',
          type: 'text',
          required: true,
        },
        {
          name: 'strength',
          label: 'Strength',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
        { name: 'why', label: 'Why', type: 'long-text' },
      ],
    },
  },
];
