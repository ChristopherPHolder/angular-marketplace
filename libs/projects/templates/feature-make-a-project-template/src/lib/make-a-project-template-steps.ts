import { FormStep } from '@marketplace/core/forms/util';

/** What “Make a project template” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Make a project template',
    schema: {
      fields: [
        {
          name: 'sourceProject',
          label: 'Source project',
          type: 'text',
          required: true,
        },
        {
          name: 'templateName',
          label: 'Template name',
          type: 'text',
          required: true,
        },
        {
          name: 'includeTaskOwners',
          label: 'Include task owners',
          type: 'yes-no',
        },
      ],
    },
  },
];
