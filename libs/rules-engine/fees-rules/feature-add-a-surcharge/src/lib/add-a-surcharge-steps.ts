import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a surcharge” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Fee',
    schema: {
      fields: [
        {
          name: 'nameShownBuyer',
          label: 'Name shown to the buyer',
          type: 'text',
          required: true,
        },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: toOptions(['Fixed amount', 'Percentage']),
        },
        {
          name: 'value',
          label: 'Value',
          type: 'number',
          required: true,
          min: 0,
          max: 1000,
        },
      ],
    },
  },
  {
    name: 'When',
    schema: {
      fields: [
        {
          name: 'applies',
          label: 'Applies to',
          type: 'choice',
          required: true,
          options: toOptions([
            'Heavy goods',
            'Remote places',
            'Express orders',
            'Small baskets',
          ]),
        },
        { name: 'from', label: 'From', type: 'date' },
      ],
    },
  },
];
