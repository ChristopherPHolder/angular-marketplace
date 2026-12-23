import { FormStep } from '@marketplace/core/forms/util';

/** What “Draft a category plan” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Plan',
    schema: {
      fields: [
        { name: 'category', label: 'Category', type: 'text', required: true },
        { name: 'owner', label: 'Owner', type: 'text', required: true },
        {
          name: 'goalYear',
          label: 'Goal for the year',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Market',
    schema: {
      fields: [
        {
          name: 'numberSuppliers',
          label: 'Number of suppliers',
          type: 'number',
          min: 0,
          max: 10000,
        },
        { name: 'mainRisk', label: 'Main risk', type: 'long-text' },
      ],
    },
  },
];
