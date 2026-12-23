import { FormStep } from '@marketplace/core/forms/util';

/** What “Pick a list” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'The list',
    schema: {
      fields: [
        {
          name: 'numberList',
          label: 'Number of the list',
          type: 'text',
          required: true,
        },
        {
          name: 'boxTrolley',
          label: 'Your box or trolley',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Result',
    schema: {
      fields: [
        {
          name: 'pickedEverything',
          label: 'Picked everything',
          type: 'yes-no',
        },
        { name: 'wasMissing', label: 'What was missing', type: 'long-text' },
      ],
    },
  },
];
