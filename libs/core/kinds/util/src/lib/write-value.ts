import { Texts } from '@marketplace/core/localization/util';
import { Money } from '@marketplace/toolkit/money';
import { KindField } from './kind';
import { choiceOf, isKnown } from './kind-fields';

/** What stands in a field, in the words of the market. Empty when nothing does. */
export function writeValue(
  texts: Texts,
  field: KindField,
  value: unknown,
  unitDisplay: 'long' | 'short' = 'long',
): string {
  if (!isKnown(value)) return '';
  switch (field.kind) {
    case 'money':
      return texts.money(value as Money);
    case 'date':
      return texts.date(value as string);
    case 'number':
      return texts.number(
        value as number,
        field.unit
          ? { style: 'unit', unit: field.unit, unitDisplay }
          : undefined,
      );
    case 'percentage':
      return texts.number((value as number) / 100, {
        style: 'percent',
        maximumFractionDigits: 1,
      });
    case 'rating':
      return `${texts.number(value as number)} / 5`;
    case 'flag':
      return texts.text(value ? 'Yes' : 'No');
    case 'choice':
      return texts.text(choiceOf(field, value)?.label ?? String(value));
    case 'list': {
      const all = value as readonly string[];
      // Ids say nothing to people.
      return field.to ? texts.number(all.length) : all.join(', ');
    }
    case 'coordinates': {
      const { latitude, longitude } = value as Readonly<Record<string, number>>;
      return [latitude, longitude]
        .map((one) => texts.number(one, { maximumFractionDigits: 2 }))
        .join(', ');
    }
    case 'object':
      return Object.values(value as object)
        .filter((one) => typeof one === 'string')
        .join(', ');
    case 'text':
    case 'long-text':
    case 'reference':
      return String(value);
    default:
      return '';
  }
}
