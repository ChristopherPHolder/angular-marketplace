import { FormSchema, toOptions } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const DOCUMENT_REQUEST_QUESTIONS: FormSchema = {
  fields: [
    {
      name: 'document',
      label: 'Which document',
      type: 'choice',
      options: toOptions([
        'Manual',
        'Certificate',
        'Receipt',
        'Something else',
      ]),
    },
    { name: 'note', label: 'A note to the seller', type: 'long-text' },
  ],
};
