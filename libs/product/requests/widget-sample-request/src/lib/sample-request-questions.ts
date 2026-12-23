import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const SAMPLE_REQUEST_QUESTIONS: FormSchema = {
  fields: [
    { name: 'which', label: 'Which sample', type: 'text', required: true },
    {
      name: 'address',
      label: 'Where to send it',
      type: 'long-text',
      required: true,
    },
  ],
};
