import {
  FieldSchema,
  FormSchema,
  toOptions,
} from '@marketplace/core/forms/util';

/** A short form with one field of most kinds, to change for a test. */
export function createFormSchema(...extra: readonly FieldSchema[]): FormSchema {
  return {
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'rooms', label: 'Rooms', type: 'number', min: 1 },
      {
        name: 'heating',
        label: 'Heating',
        type: 'choice',
        options: toOptions(['Gas', 'Heat pump']),
      },
      {
        name: 'extras',
        label: 'Extras',
        type: 'choices',
        options: toOptions(['Lift', 'Garden']),
      },
      { name: 'balcony', label: 'Balcony', type: 'yes-no' },
      ...extra,
    ],
  };
}
