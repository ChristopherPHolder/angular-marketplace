import { FormStep } from '@marketplace/core/forms/util';

/** What “Target a content block” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Block',
    schema: {
      fields: [
        { name: 'page', label: 'Page', type: 'text', required: true },
        { name: 'audience', label: 'Audience', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Variant',
    schema: {
      fields: [
        { name: 'headline', label: 'Headline', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'long-text' },
        { name: 'showFrom', label: 'Show from', type: 'date' },
      ],
    },
  },
];
