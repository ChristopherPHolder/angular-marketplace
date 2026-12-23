import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Relate items” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Items',
    schema: {
      fields: [
        {
          name: 'firstItemNumber',
          label: 'First item number',
          type: 'text',
          required: true,
        },
        {
          name: 'secondItemNumber',
          label: 'Second item number',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'How',
    schema: {
      fields: [
        {
          name: 'relation',
          label: 'Relation',
          type: 'choice',
          required: true,
          options: toOptions([
            'Accessory',
            'Spare part',
            'Alternative',
            'Successor',
          ]),
        },
        { name: 'bothWays', label: 'Both ways', type: 'yes-no' },
      ],
    },
  },
];
