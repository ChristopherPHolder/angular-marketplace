// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Type } from '@angular/core';
import { FieldDefinition } from '@marketplace/core/catalog/util';

/** A field's components are named by its type and the surface, such as `TextFilter`. */
function field(
  type: string,
  name: string,
  library: () => Promise<Record<string, unknown>>,
): FieldDefinition {
  const load = (surface: string) => async () =>
    (await library())[name + surface] as Type<unknown>;
  return {
    type,
    load: {
      display: load('Display'),
      'card-label': load('CardLabel'),
      filter: load('Filter'),
      'form-input': load('FormInput'),
      'comparison-cell': load('ComparisonCell'),
      'table-cell': load('TableCell'),
      settings: load('Settings'),
    },
  };
}

export const fields: readonly FieldDefinition[] = [
  field('text', 'Text', () => import('@marketplace/fields/text')),
  field('number', 'Number', () => import('@marketplace/fields/number')),
  field(
    'measurement',
    'Measurement',
    () => import('@marketplace/fields/measurement'),
  ),
  field(
    'dimensions',
    'Dimensions',
    () => import('@marketplace/fields/dimensions'),
  ),
  field('price', 'Price', () => import('@marketplace/fields/price')),
  field('yes-or-no', 'YesOrNo', () => import('@marketplace/fields/yes-or-no')),
  field(
    'single-choice',
    'SingleChoice',
    () => import('@marketplace/fields/single-choice'),
  ),
  field(
    'multiple-choice',
    'MultipleChoice',
    () => import('@marketplace/fields/multiple-choice'),
  ),
  field('colour', 'Colour', () => import('@marketplace/fields/colour')),
  field('size', 'Size', () => import('@marketplace/fields/size')),
  field('date', 'Date', () => import('@marketplace/fields/date')),
  field(
    'date-range',
    'DateRange',
    () => import('@marketplace/fields/date-range'),
  ),
  field('time', 'Time', () => import('@marketplace/fields/time')),
  field('duration', 'Duration', () => import('@marketplace/fields/duration')),
  field('schedule', 'Schedule', () => import('@marketplace/fields/schedule')),
  field(
    'number-range',
    'NumberRange',
    () => import('@marketplace/fields/number-range'),
  ),
  field('rating', 'Rating', () => import('@marketplace/fields/rating')),
  field('grade', 'Grade', () => import('@marketplace/fields/grade')),
  field('country', 'Country', () => import('@marketplace/fields/country')),
  field('language', 'Language', () => import('@marketplace/fields/language')),
  field('place', 'Place', () => import('@marketplace/fields/place')),
  field('address', 'Address', () => import('@marketplace/fields/address')),
  field(
    'phone-number',
    'PhoneNumber',
    () => import('@marketplace/fields/phone-number'),
  ),
  field(
    'email-address',
    'EmailAddress',
    () => import('@marketplace/fields/email-address'),
  ),
  field('link', 'Link', () => import('@marketplace/fields/link')),
  field('file', 'File', () => import('@marketplace/fields/file')),
  field('image', 'Image', () => import('@marketplace/fields/image')),
  field('video', 'Video', () => import('@marketplace/fields/video')),
  field('audio', 'Audio', () => import('@marketplace/fields/audio')),
  field(
    'certificate',
    'Certificate',
    () => import('@marketplace/fields/certificate'),
  ),
  field(
    'person-or-company',
    'PersonOrCompany',
    () => import('@marketplace/fields/person-or-company'),
  ),
  field('barcode', 'Barcode', () => import('@marketplace/fields/barcode')),
  field(
    'composition',
    'Composition',
    () => import('@marketplace/fields/composition'),
  ),
  field('table', 'Table', () => import('@marketplace/fields/table')),
];
