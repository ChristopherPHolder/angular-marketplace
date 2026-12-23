import { FormStep } from '@marketplace/core/forms/util';
import { BUSINESS_RULE_AREA_OPTIONS } from '@marketplace/entities/business-rule/model';

/** What “Add a green option” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'condition', label: 'When', type: 'text', required: true },
        { name: 'outcome', label: 'Then', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'area',
          label: 'Area',
          type: 'choice',
          required: true,
          options: [...BUSINESS_RULE_AREA_OPTIONS],
        },
        {
          name: 'priority',
          label: 'Order',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'validFrom', label: 'Valid from', type: 'date' },
      ],
    },
  },
];
