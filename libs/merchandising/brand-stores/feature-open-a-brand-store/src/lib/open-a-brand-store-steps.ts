import { FormStep } from '@marketplace/core/forms/util';

/** What “Open a brand store” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Brand',
    schema: {
      fields: [
        {
          name: 'brandName',
          label: 'Brand name',
          type: 'text',
          required: true,
        },
        {
          name: 'companyNumber',
          label: 'Company number',
          type: 'text',
          required: true,
        },
        { name: 'website', label: 'Website', type: 'link' },
      ],
    },
  },
  {
    name: 'Store',
    schema: {
      fields: [
        {
          name: 'brandAbout',
          label: 'What the brand is about',
          type: 'long-text',
        },
        { name: 'wantedOpening', label: 'Wanted opening', type: 'date' },
      ],
    },
  },
];
