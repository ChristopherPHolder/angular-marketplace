// Written by `npm run libraries` from the plan. Changes are overwritten.
import { FieldDefinition } from '@marketplace/core/catalog/util';

const types = [
  'text',
  'number',
  'measurement',
  'dimensions',
  'price',
  'yes-or-no',
  'single-choice',
  'multiple-choice',
  'colour',
  'size',
  'date',
  'date-range',
  'time',
  'duration',
  'schedule',
  'number-range',
  'rating',
  'grade',
  'country',
  'language',
  'place',
  'address',
  'phone-number',
  'email-address',
  'link',
  'file',
  'image',
  'video',
  'audio',
  'certificate',
  'person-or-company',
  'barcode',
  'composition',
  'table',
] as const;

export const fields: readonly FieldDefinition[] = types.map((type) => ({
  type,
  load: {
    display: async () =>
      (await import('./showing')).components[`${type}/display`],
    'card-label': async () =>
      (await import('./showing')).components[`${type}/card-label`],
    filter: async () =>
      (await import('./filtering')).components[`${type}/filter`],
    'form-input': async () =>
      (await import('./asking')).components[`${type}/form-input`],
    'comparison-cell': async () =>
      (await import('./showing')).components[`${type}/comparison-cell`],
    'table-cell': async () =>
      (await import('./showing')).components[`${type}/table-cell`],
    settings: async () =>
      (await import('./setting-up')).components[`${type}/settings`],
  },
}));
