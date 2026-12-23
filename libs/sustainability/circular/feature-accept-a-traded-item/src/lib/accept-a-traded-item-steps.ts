import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Accept a traded item” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Accept a traded item',
    schema: {
      fields: [
        {
          name: 'offerReference',
          label: 'Offer reference',
          type: 'text',
          required: true,
        },
        {
          name: 'conditionArrival',
          label: 'Condition on arrival',
          type: 'choice',
          required: true,
          options: toOptions(['Like new', 'Good', 'Worn', 'Broken']),
        },
        { name: 'notesItem', label: 'Notes on the item', type: 'long-text' },
      ],
    },
  },
];
