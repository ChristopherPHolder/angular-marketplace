import { FormStep } from '@marketplace/core/forms/util';

/** What “Annotate a report” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Annotate a report',
    schema: {
      fields: [
        {
          name: 'reportName',
          label: 'Report name',
          type: 'text',
          required: true,
        },
        { name: 'dateRefers', label: 'Date it refers to', type: 'date' },
        { name: 'note', label: 'Your note', type: 'long-text', required: true },
      ],
    },
  },
];
