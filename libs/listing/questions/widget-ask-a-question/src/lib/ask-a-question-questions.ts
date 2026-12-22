import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const ASK_AQUESTION_QUESTIONS: FormSchema = {
  fields: [
    { name: 'text', label: 'Your question', type: 'long-text', required: true },
  ],
};
