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

/** The fields a plain input can fill in. Any other draws its own `form-input`. */
const PLAIN: Readonly<Record<string, FieldType>> = {
  text: 'text',
  'long-text': 'long-text',
  number: 'number',
  date: 'date',
  time: 'time',
  'phone-number': 'phone',
  'email-address': 'email',
  link: 'link',
  'serial-number': 'text',
  'yes-or-no': 'yes-no',
  'single-choice': 'choice',
  'multiple-choice': 'choices',
};

/** The part of the sell form that asks about this kind of listing. */
export function formSchemaOf({ attributes }: ListingType): FormSchema {
  return { fields: attributes.map(fieldOf) };
}

function fieldOf(attribute: AttributeDefinition): FieldSchema {
  const { name, label, unit, options, required, settings } = attribute;
  const type = PLAIN[attribute.type] ?? 'custom';
  return {
    name,
    label,
    type,
    // "No balcony" is an answer too, so nobody has to tick it.
    required: type === 'yes-no' ? false : required,
    // A field that draws itself also shows its unit.
    unit:
      type === 'custom'
        ? undefined
        : settings?.['format'] === 'percent'
          ? '%'
          : unit,
    options: options && toOptions(options),
  };
}
