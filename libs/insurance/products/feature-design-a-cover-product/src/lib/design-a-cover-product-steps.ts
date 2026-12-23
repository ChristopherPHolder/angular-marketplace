import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Design a cover product” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Product',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'protects',
          label: 'Protects',
          type: 'choice',
          required: true,
          options: toOptions([
            'Damage',
            'Theft',
            'Extended warranty',
            'Delivery',
            'Travel',
          ]),
        },
      ],
    },
  },
  {
    name: 'Price',
    schema: {
      fields: [
        {
          name: 'premiumPerMonth',
          label: 'Premium per month',
          type: 'number',
          required: true,
          min: 0,
          max: 1000,
        },
        { name: 'excess', label: 'Excess', type: 'number', min: 0, max: 1000 },
        {
          name: 'termMonths',
          label: 'Term in months',
          type: 'number',
          required: true,
          min: 1,
          max: 60,
        },
      ],
    },
  },
];
