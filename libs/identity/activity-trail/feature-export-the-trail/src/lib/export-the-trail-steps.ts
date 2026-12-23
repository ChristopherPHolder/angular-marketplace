import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Export the trail” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Range',
    schema: {
      fields: [
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'to', label: 'To', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Format',
    schema: {
      fields: [
        {
          name: 'fileType',
          label: 'File type',
          type: 'choice',
          required: true,
          options: toOptions(['CSV', 'JSON']),
        },
        {
          name: 'onlySensitiveActions',
          label: 'Only sensitive actions',
          type: 'yes-no',
        },
      ],
    },
  },
];
