import { FormStep } from '@marketplace/core/forms/util';

/** What “Add commodity codes” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add commodity codes',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        {
          name: 'commodityCode',
          label: 'Commodity code',
          type: 'text',
          required: true,
        },
        {
          name: 'countryOrigin',
          label: 'Country of origin',
          type: 'text',
          required: true,
        },
      ],
    },
  },
];
