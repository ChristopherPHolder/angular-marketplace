import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const QUICK_ORDER_QUESTIONS: FormSchema = {
  fields: [
    { name: 'item', label: 'Item number', type: 'text', required: true },
    {
      name: 'quantity',
      label: 'How many',
      type: 'number',
      min: 0,
      required: true,
    },
  ],
};
