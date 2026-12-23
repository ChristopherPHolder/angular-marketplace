import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Define a fact type” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Fact',
    schema: {
      fields: [
        {
          name: 'nameFact',
          label: 'Name of the fact',
          type: 'text',
          required: true,
        },
        {
          name: 'stands',
          label: 'What it stands for',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Shape',
    schema: {
      fields: [
        {
          name: 'kindValue',
          label: 'Kind of value',
          type: 'choice',
          required: true,
          options: toOptions(['Text', 'Number', 'Money', 'Date', 'Yes or no']),
        },
        { name: 'mayBeEmpty', label: 'May be empty', type: 'yes-no' },
        { name: 'exampleValue', label: 'Example value', type: 'text' },
      ],
    },
  },
];
