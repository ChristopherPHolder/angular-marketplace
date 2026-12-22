import { hasValue, numberIn } from '@marketplace/core/catalog/util';
import { AttributeDefinition } from '@marketplace/core/configuration/util';

/** A number, and what it counts. */
export interface Amount {
  readonly value: number;
  /** As the seller or the market wrote it: `km`, `%`, `money`. */
  readonly unit?: string;
}

/**
 * The number a listing says about something, with its unit: the one that comes
 * with the value, or the one the market gave the attribute.
 */
export function amountIn(
  value: unknown,
  attribute?: Pick<AttributeDefinition, 'unit' | 'settings'>,
): Amount | undefined {
  if (!hasValue(value) || typeof value === 'boolean') return undefined;
  const number = typeof value === 'string' ? toNumber(value) : numberIn(value);
  if (number === undefined) return undefined;
  const { unit, currency } = Object(value) as Record<string, unknown>;
  const written =
    typeof unit === 'string'
      ? unit
      : currency
        ? 'money'
        : attribute?.settings?.['format'] === 'percent'
          ? '%'
          : attribute?.unit;
  return written ? { value: number, unit: written } : { value: number };
}

/** For what stands in a cell of a table: `1200`, `4.5`. Anything else is no number. */
export function toNumber(text: string | undefined): number | undefined {
  const written = text?.trim();
  if (!written) return undefined;
  const number = Number(written);
  return Number.isFinite(number) ? number : undefined;
}

/** How far a number is between two others, from 0 to 1. They may run backwards. */
export function shareBetween(value: number, from: number, to: number): number {
  if (from === to) return 0;
  return Math.min(1, Math.max(0, (value - from) / (to - from)));
}
