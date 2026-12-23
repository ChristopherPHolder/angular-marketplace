import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const ENQUIRY_QUESTIONS: FormSchema = {
  fields: [
    { name: 'name', label: 'Your name', type: 'text', required: true },
    { name: 'email', label: 'Email address', type: 'email', required: true },
    {
      name: 'message',
      label: 'Your message',
      type: 'long-text',
      required: true,
    },
  ],
};
