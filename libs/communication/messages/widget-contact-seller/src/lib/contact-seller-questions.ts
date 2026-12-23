import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const CONTACT_SELLER_QUESTIONS: FormSchema = {
  fields: [
    { name: 'text', label: 'Your message', type: 'long-text', required: true },
  ],
};
