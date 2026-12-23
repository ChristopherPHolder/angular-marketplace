import { FormSchema, toOptions } from '@marketplace/core/forms/util';

/** What we ask, in this order. */
export const SURVEY_QUESTIONS: FormSchema = {
  fields: [
    {
      name: 'rating',
      label: 'How was your visit?',
      type: 'choice',
      options: toOptions(['Great', 'Fine', 'Poor!']),
    },
    { name: 'missing', label: 'What was missing?', type: 'long-text' },
    { name: 'again', label: 'Would you come again?', type: 'yes-no' },
  ],
};
