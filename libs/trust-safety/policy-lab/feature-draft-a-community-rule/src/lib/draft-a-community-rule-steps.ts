import { FormStep } from '@marketplace/core/forms/util';

/** What “Draft a community rule” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Rule',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'wording',
          label: 'Wording',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Intent',
    schema: {
      fields: [
        {
          name: 'problemSolves',
          label: 'Problem it solves',
          type: 'long-text',
          required: true,
        },
        {
          name: 'examplesStillAllowed',
          label: 'Examples of what is still allowed',
          type: 'long-text',
        },
        { name: 'plannedStart', label: 'Planned start', type: 'date' },
      ],
    },
  },
];
