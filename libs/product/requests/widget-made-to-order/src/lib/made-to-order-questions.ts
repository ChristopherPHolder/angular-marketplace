import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const MADE_TO_ORDER_QUESTIONS: FormSchema = {
  fields: [
    {
      name: 'width',
      label: 'Width in cm',
      type: 'number',
      min: 0,
      required: true,
    },
    {
      name: 'height',
      label: 'Height in cm',
      type: 'number',
      min: 0,
      required: true,
    },
    { name: 'wishes', label: 'Your wishes', type: 'long-text' },
  ],
};
