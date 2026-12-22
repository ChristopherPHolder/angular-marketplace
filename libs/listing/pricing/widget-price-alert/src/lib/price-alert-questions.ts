import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const PRICE_ALERT_QUESTIONS: FormSchema = {
  fields: [
    {
      name: 'price',
      label: 'Your price',
      type: 'number',
      min: 0,
      required: true,
    },
    { name: 'email', label: 'Email address', type: 'email', required: true },
  ],
};
