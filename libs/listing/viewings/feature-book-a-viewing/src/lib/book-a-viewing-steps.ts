import { FormSchema } from '@marketplace/core/forms/util';

export interface BookAViewingStep {
  readonly name: string;
  readonly schema: FormSchema;
}

/** What “Book a viewing” asks, in the order it asks it. */
export const STEPS: readonly BookAViewingStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'startsAt', label: 'Starts', type: 'date', required: true },
        {
          name: 'people',
          label: 'People',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'place', label: 'Meeting point', type: 'text', required: true },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
];
