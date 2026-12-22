import { hasValue } from '@marketplace/core/catalog/util';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { Texts } from '@marketplace/core/localization/util';

/** Any value as words, for when the field's own component isn't there. */
export function plainText(
  value: unknown,
  { type, unit }: Pick<AttributeDefinition, 'type' | 'unit'>,
  texts: Texts,
): string {
  if (!hasValue(value)) return '';
  if (Array.isArray(value)) {
    return value.map((one) => plainText(one, { type, unit }, texts)).join(', ');
  }
  switch (typeof value) {
    case 'boolean':
      return texts.text(value ? 'Yes' : 'No');
    case 'number': {
      const number = type === 'year' ? String(value) : texts.number(value);
      return unit ? `${number} ${unit}` : number;
    }
    case 'object':
      return plainObject(value as Record<string, unknown>, texts);
    default:
      return /^\d{4}-\d{2}-\d{2}$/.test(String(value))
        ? texts.date(String(value))
        : texts.text(String(value));
  }
}

function plainObject(value: Record<string, unknown>, texts: Texts): string {
  const { amount, currency, value: inner, unit, label, name } = value;
  if (typeof amount === 'number' && typeof currency === 'string') {
    return texts.money({ amount, currency });
  }
  if (inner !== undefined) {
    return plainText(inner, { type: '', unit: unit as string }, texts);
  }
  const parts = label ?? name ?? Object.values(value);
  return plainText(parts, { type: '' }, texts);
}
