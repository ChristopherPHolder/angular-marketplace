import { FormSchema, toOptions } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const PERSONALISATION_QUESTIONS: FormSchema = {
  fields: [
    { name: 'words', label: 'What to write', type: 'text', required: true },
    {
      name: 'style',
      label: 'Lettering',
      type: 'choice',
      options: toOptions(['Plain', 'Handwritten', 'Engraved']),
    },
    { name: 'wishes', label: 'Anything else', type: 'long-text' },
  ],
};
