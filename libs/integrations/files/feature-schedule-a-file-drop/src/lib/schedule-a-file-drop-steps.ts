import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Schedule a file drop” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'File',
    schema: {
      fields: [
        {
          name: 'fileNamePattern',
          label: 'File name pattern',
          type: 'text',
          required: true,
        },
        {
          name: 'direction',
          label: 'Direction',
          type: 'choice',
          required: true,
          options: toOptions(['We send', 'We receive']),
        },
      ],
    },
  },
  {
    name: 'Timing',
    schema: {
      fields: [
        {
          name: 'every',
          label: 'Every',
          type: 'choice',
          required: true,
          options: toOptions(['Hour', 'Day', 'Week']),
        },
        { name: 'at', label: 'At', type: 'time' },
        {
          name: 'warnIfMissing',
          label: 'Warn if it is missing',
          type: 'yes-no',
        },
      ],
    },
  },
];
