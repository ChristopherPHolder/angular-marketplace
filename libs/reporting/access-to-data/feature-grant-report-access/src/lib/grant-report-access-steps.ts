import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Grant report access” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Access',
    schema: {
      fields: [
        {
          name: 'roleEMail',
          label: 'Role or e-mail',
          type: 'text',
          required: true,
        },
        {
          name: 'reportFolder',
          label: 'Report or folder',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Limits',
    schema: {
      fields: [
        {
          name: 'level',
          label: 'Level',
          type: 'choice',
          required: true,
          options: toOptions(['View', 'Export', 'Edit']),
        },
        { name: 'until', label: 'Until', type: 'date' },
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
      ],
    },
  },
];
