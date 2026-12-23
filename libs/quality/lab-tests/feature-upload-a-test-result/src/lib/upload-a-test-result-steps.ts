import { FormStep } from '@marketplace/core/forms/util';

/** What “Upload a test result” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Upload a test result',
    schema: {
      fields: [
        {
          name: 'testedArticle',
          label: 'Tested article',
          type: 'text',
          required: true,
        },
        {
          name: 'laboratory',
          label: 'Laboratory',
          type: 'text',
          required: true,
        },
        { name: 'passed', label: 'Passed', type: 'yes-no' },
        {
          name: 'linkReport',
          label: 'Link to the report',
          type: 'link',
          required: true,
        },
      ],
    },
  },
];
