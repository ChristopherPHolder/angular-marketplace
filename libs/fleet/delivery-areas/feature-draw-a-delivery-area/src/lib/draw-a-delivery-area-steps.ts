import { FormStep } from '@marketplace/core/forms/util';

/** What “Draw a delivery area” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'postalCodes', label: 'Postal codes', type: 'text' },
        {
          name: 'leadDays',
          label: 'Arrives after',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'weekdays', label: 'Delivery days', type: 'text' },
        { name: 'sameDay', label: 'Same day possible', type: 'yes-no' },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'fee',
          label: 'Delivery fee',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'freeFrom', label: 'Free from', type: 'number', min: 0 },
      ],
    },
  },
];
