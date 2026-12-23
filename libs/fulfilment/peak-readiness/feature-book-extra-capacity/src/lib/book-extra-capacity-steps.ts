import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Book extra capacity” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Capacity',
    schema: {
      fields: [
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: toOptions([
            'Staff',
            'Storage space',
            'Carrier collection',
            'Packing station',
          ]),
        },
        { name: 'location', label: 'Location', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'When',
    schema: {
      fields: [
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'until', label: 'Until', type: 'date', required: true },
        { name: 'much', label: 'How much', type: 'number', min: 1, max: 10000 },
      ],
    },
  },
];
