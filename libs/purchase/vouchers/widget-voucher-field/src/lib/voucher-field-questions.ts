import { FormSchema } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const VOUCHER_FIELD_QUESTIONS: FormSchema = {
  fields: [{ name: 'code', label: 'Your code', type: 'text', required: true }],
};
