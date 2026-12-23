import { FormStep } from '@marketplace/core/forms/util';

/** What “Start from a template” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Start from a template',
    schema: {
      fields: [
        {
          name: 'templateUse',
          label: 'Template to use',
          type: 'text',
          required: true,
        },
        {
          name: 'newProjectName',
          label: 'New project name',
          type: 'text',
          required: true,
        },
        {
          name: 'startDate',
          label: 'Start date',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
