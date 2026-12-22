import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const SEARCH_CHAT_QUESTIONS: FormSchema = {
  fields: [
    {
      name: 'text',
      label: 'What is it for?',
      type: 'long-text',
      required: true,
    },
    { name: 'budget', label: 'What may it cost?', type: 'number', min: 0 },
  ],
};
