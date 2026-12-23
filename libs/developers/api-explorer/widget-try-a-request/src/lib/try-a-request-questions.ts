import { FormSchema, toOptions } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const TRY_AREQUEST_QUESTIONS: FormSchema = {
  fields: [
    {
      name: 'method',
      label: 'Method',
      type: 'choice',
      options: toOptions(['GET', 'POST', 'PUT', 'DELETE!']),
    },
    { name: 'path', label: 'Path', type: 'text', required: true },
  ],
};
