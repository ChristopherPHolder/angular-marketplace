import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Publish a rule template” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Template',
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
          name: 'takenFromRule',
          label: 'Taken from rule set',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Help',
    schema: {
      fields: [
        {
          name: 'solves',
          label: 'What it solves',
          type: 'long-text',
          required: true,
        },
        {
          name: 'category',
          label: 'Category',
          type: 'choice',
          required: true,
          options: toOptions(['Pricing', 'Fraud', 'Delivery', 'Service']),
        },
      ],
    },
  },
];
