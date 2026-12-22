import { AttributeValues } from '@marketplace/core/catalog/util';
import {
  AttributeDefinition,
  ListingType,
} from '@marketplace/core/configuration/util';

/** What somebody could say, by the type of field. Others stay empty. */
const MADE_UP: Readonly<
  Record<string, (attribute: AttributeDefinition) => unknown>
> = {
  text: ({ options, label }) => options?.[0] ?? label,
  number: ({ settings }) => (settings?.['format'] === 'year' ? 2021 : 12),
  'yes-or-no': () => true,
  'single-choice': ({ options }) => options?.[0],
  'multiple-choice': ({ options }) => options?.slice(0, 2),
  size: ({ options }) => options?.[0] ?? 'M',
  grade: ({ options }) => options?.[0],
  colour: () => 'green',
  date: () => '2026-03-14',
  time: () => '18:30',
  price: () => ({ amount: 120, currency: 'EUR' }),
  measurement: ({ unit }) => ({ value: 40, unit: unit ?? 'cm' }),
  duration: () => ({ value: 45, unit: 'minute' }),
  rating: () => 4,
};

/** A listing nobody sells, to show a kind that has none so far. */
export function madeUpAnswers({ attributes }: ListingType): AttributeValues {
  return Object.fromEntries(
    attributes.flatMap((attribute) => {
      const value = MADE_UP[attribute.type]?.(attribute);
      return value === undefined ? [] : [[attribute.name, value]];
    }),
  );
}
