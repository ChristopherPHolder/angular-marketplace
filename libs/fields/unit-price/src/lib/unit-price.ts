import { Money } from '@marketplace/toolkit/money';

/** What a certain amount costs, such as a kilogram of apples. */
export interface UnitPrice extends Money {
  /** Such as `kg`, `100 g` or `piece`. */
  readonly per: string;
}

/** What shops usually compare by. A market can have others. */
export const USUAL_AMOUNTS: readonly string[] = [
  'kg',
  '100 g',
  'l',
  '100 ml',
  'm',
  'm²',
  'piece',
];

/** Small amounts, and how many of them make the one people compare by. */
const LARGER: Readonly<Record<string, readonly [string, number]>> = {
  '100 g': ['kg', 10],
  '100 ml': ['l', 10],
};

export function readUnitPrice(value: unknown): UnitPrice | undefined {
  const { amount, currency, per } = partsOf(value);
  const price = amountIn(amount);
  const code = currencyIn(currency);
  const unit = textIn(per);
  return price !== undefined && code && unit
    ? { amount: price, currency: code, per: unit }
    : undefined;
}

/** The price of a kilogram or a liter: €0.45 for 100 g is €4.50 for a kilogram. */
export function comparable(unitPrice: UnitPrice): UnitPrice {
  const [per, times] = LARGER[unitPrice.per] ?? [unitPrice.per, 1];
  return {
    ...unitPrice,
    amount: Math.round(unitPrice.amount * times * 100) / 100,
    per,
  };
}

/** Three letters. Anything else makes `Intl` throw. */
function currencyIn(value: unknown): string | undefined {
  return typeof value === 'string' && /^[A-Z]{3}$/.test(value)
    ? value
    : undefined;
}

function amountIn(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
    ? value
    : undefined;
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
