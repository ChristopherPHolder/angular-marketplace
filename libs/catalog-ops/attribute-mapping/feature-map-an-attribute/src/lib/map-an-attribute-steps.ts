import { FormStep } from '@marketplace/core/forms/util';

/** What “Map an attribute” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Map an attribute',
    schema: {
      fields: [
        {
          name: 'sourceName',
          label: 'Source name',
          type: 'text',
          required: true,
        },
        {
          name: 'ourAttribute',
          label: 'Our attribute',
          type: 'text',
          required: true,
        },
        {
          name: 'sourceValue',
          label: 'Source value',
          type: 'text',
          required: true,
        },
        { name: 'ourValue', label: 'Our value', type: 'text', required: true },
      ],
    },
  },
];
