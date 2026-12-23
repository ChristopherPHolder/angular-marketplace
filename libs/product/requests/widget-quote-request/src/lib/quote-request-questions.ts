import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const QUOTE_REQUEST_QUESTIONS: FormSchema = {
  fields: [
    {
      name: 'amount',
      label: 'How many',
      type: 'number',
      min: 0,
      required: true,
    },
    { name: 'when', label: 'Needed by', type: 'date' },
    {
      name: 'details',
      label: 'What else we should know',
      type: 'long-text',
      required: true,
    },
  ],
};
