import {
  AttributeDefinition,
  ListingType,
} from '@marketplace/core/configuration/util';
import {
  FieldSchema,
  FieldType,
  FormSchema,
  toOptions,
} from '@marketplace/core/forms/util';
import { columnsOf, mostLinesOf } from './table-columns';

/** The fields a plain input can fill in. Any other draws its own `form-input`. */
const PLAIN: Readonly<Record<string, FieldType>> = {
  text: 'text',
  number: 'number',
  date: 'date',
  time: 'time',
  'phone-number': 'phone',
  'email-address': 'email',
  link: 'link',
  'yes-or-no': 'yes-no',
  'single-choice': 'choice',
  'multiple-choice': 'choices',
  table: 'rows',
};

/** The part of the sell form that asks about this kind of listing. */
export function formSchemaOf({ attributes }: ListingType): FormSchema {
  return { fields: attributes.map(fieldOf) };
}

function typeOf(type: string, format: unknown): FieldType {
  if (type === 'text' && format === 'long') return 'long-text';
  return PLAIN[type] ?? 'custom';
}

function fieldOf(attribute: AttributeDefinition): FieldSchema {
  const { name, label, unit, options, required, settings } = attribute;
  const { format, own } = settings ?? {};
  const type = own ? 'custom' : typeOf(attribute.type, format);
  return {
    name,
    label,
    type,
    // "No balcony" is an answer too, so nobody has to tick it.
    required: type === 'yes-no' ? false : required,
    // A field that draws itself also shows its unit.
    unit: type === 'custom' ? undefined : format === 'percent' ? '%' : unit,
    options: options && toOptions(options),
    ...(type === 'rows' && {
      columns: columnsOf(attribute),
      most: mostLinesOf(attribute),
    }),
  };
}
