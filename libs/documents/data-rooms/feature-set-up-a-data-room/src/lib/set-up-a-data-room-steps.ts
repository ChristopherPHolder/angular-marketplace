import { FormStep } from '@marketplace/core/forms/util';

/** What “Set up a data room” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Room',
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
          name: 'whatItIs',
          label: 'What it is for',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'People',
    schema: {
      fields: [
        {
          name: 'eMailEach',
          label: 'E-mail of each person, one for each line',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Rules',
    schema: {
      fields: [
        { name: 'closes', label: 'Closes on', type: 'date', required: true },
        { name: 'mayDownload', label: 'May download', type: 'yes-no' },
        {
          name: 'signPromiseSecrecy',
          label: 'Sign a promise of secrecy first',
          type: 'yes-no',
        },
      ],
    },
  },
];
