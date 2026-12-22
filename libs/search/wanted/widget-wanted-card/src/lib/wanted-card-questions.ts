import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const WANTED_CARD_QUESTIONS: FormSchema = {
  fields: [
    {
      name: 'title',
      label: 'What are you looking for?',
      type: 'text',
      required: true,
    },
    { name: 'budget', label: 'What would you pay?', type: 'number', min: 0 },
    { name: 'text', label: 'What matters about it?', type: 'long-text' },
  ],
};
