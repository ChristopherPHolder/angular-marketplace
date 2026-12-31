import { hasValue } from '@marketplace/core/catalog/util';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { Texts } from '@marketplace/core/localization/util';

/** Codes that nobody reads, and what they name. */
const NAMED: Readonly<Record<string, Intl.DisplayNamesType>> = {
  country: 'region',
  language: 'language',
};

/** Any value as words, for when the field's own component isn't there. */
export function plainText(
  value: unknown,
  attribute: Pick<AttributeDefinition, 'type' | 'unit' | 'settings'>,
  texts: Texts,
): string {
  if (!hasValue(value)) return '';
  if (Array.isArray(value)) {
    return value.map((one) => plainText(one, attribute, texts)).join(', ');
  }
  switch (typeof value) {
    case 'boolean':
      return texts.text(value ? 'Yes' : 'No');
    case 'number': {
      const { unit, settings } = attribute;
      const format = settings?.['format'];
      // Nobody writes the year 2,024.
      const number = format === 'year' ? String(value) : texts.number(value);
      if (format === 'percent') return `${number}%`;
      return unit ? `${number} ${unit}` : number;
    }
    case 'object':
      return plainObject(value as Record<string, unknown>, texts);
    default:
      if (attribute.type in NAMED) return nameOf(value, attribute.type, texts);
      return /^\d{4}-\d{2}-\d{2}$/.test(String(value))
        ? texts.date(String(value))
        : texts.text(String(value));
  }
}

/** What isn't a code stays as it is. */
function nameOf(code: unknown, type: string, texts: Texts): string {
  const names = new Intl.DisplayNames(texts.language(), { type: NAMED[type] });
  try {
    return names.of(String(code)) ?? String(code);
  } catch {
    return String(code);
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
