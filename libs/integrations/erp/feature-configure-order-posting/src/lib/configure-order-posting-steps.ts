import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Configure order posting” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Configure order posting',
    schema: {
      fields: [
        {
          name: 'postWhen',
          label: 'Post when',
          type: 'choice',
          options: toOptions(['Paid', 'Shipped', 'Delivered']),
        },
        {
          name: 'collectIntoOne',
          label: 'Collect into one daily entry',
          type: 'yes-no',
        },
        {
          name: 'prefixDocumentNumbers',
          label: 'Prefix for document numbers',
          type: 'text',
        },
        {
          name: 'includeDeliveryCosts',
          label: 'Include delivery costs',
          type: 'yes-no',
        },
      ],
    },
  },
];
