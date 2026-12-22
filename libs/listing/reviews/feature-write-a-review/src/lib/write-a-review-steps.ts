import { FormSchema } from '@marketplace/core/forms/util';

export interface WriteAReviewStep {
  readonly name: string;
  readonly schema: FormSchema;
}

/** What “Write a review” asks, in the order it asks it. */
export const STEPS: readonly WriteAReviewStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'rating',
          label: 'Rating',
          type: 'number',
          required: true,
          min: 1,
          max: 5,
        },
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'text', label: 'Review', type: 'long-text', required: true },
      ],
    },
  },
];
