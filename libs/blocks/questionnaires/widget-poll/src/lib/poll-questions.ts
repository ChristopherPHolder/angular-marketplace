import { FormSchema, toOptions } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const POLL_QUESTIONS: FormSchema = {
  fields: [
    {
      name: 'choice',
      label: 'Your pick',
      type: 'choice',
      options: toOptions(['More sellers', 'More photos', 'Faster delivery']),
    },
  ],
};
