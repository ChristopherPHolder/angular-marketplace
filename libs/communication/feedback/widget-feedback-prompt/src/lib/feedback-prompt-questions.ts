import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const FEEDBACK_PROMPT_QUESTIONS: FormSchema = {
  fields: [
    {
      name: 'text',
      label: 'What could be better',
      type: 'long-text',
      required: true,
    },
  ],
};
