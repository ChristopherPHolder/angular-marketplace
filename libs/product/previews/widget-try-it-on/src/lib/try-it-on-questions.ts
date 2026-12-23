import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const TRY_IT_ON_QUESTIONS: FormSchema = {
  fields: [
    { name: 'day', label: 'Which day', type: 'date', required: true },
    { name: 'size', label: 'Your size', type: 'text' },
  ],
};
