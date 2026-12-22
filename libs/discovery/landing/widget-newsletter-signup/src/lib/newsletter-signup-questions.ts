import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const NEWSLETTER_SIGNUP_QUESTIONS: FormSchema = {
  fields: [
    { name: 'email', label: 'Email address', type: 'email', required: true },
  ],
};
