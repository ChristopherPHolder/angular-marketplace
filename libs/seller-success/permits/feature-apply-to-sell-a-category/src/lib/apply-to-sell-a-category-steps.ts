import { FormStep } from '@marketplace/core/forms/util';

/** What “Apply to sell a category” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Apply to sell a category',
    schema: {
      fields: [
        { name: 'category', label: 'Category', type: 'text', required: true },
        {
          name: 'businessLicenceLink',
          label: 'Business licence link',
          type: 'link',
          required: true,
        },
        {
          name: 'whereSource',
          label: 'Where do you source it?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
