import { FormStep } from '@marketplace/core/forms/util';
import { COMPANY_INDUSTRY_OPTIONS } from '@marketplace/entities/company/model';

/** What “Stand planner” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Stand planner',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'taxNumber', label: 'Tax number', type: 'text' },
        {
          name: 'city',
          label: 'City',
          type: 'text',
          required: true,
          autocomplete: 'address-level2',
        },
        { name: 'note', label: 'Note', type: 'long-text' },
        {
          name: 'industry',
          label: 'Industry',
          type: 'choice',
          required: true,
          options: [...COMPANY_INDUSTRY_OPTIONS],
        },
      ],
    },
  },
];
