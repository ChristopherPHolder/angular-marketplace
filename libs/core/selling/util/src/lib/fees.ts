import { FeeRule, SellingRules } from '@marketplace/core/configuration/util';

/** What a fee depends on. */
export interface Sale {
  readonly price: number;
  /** The kind of listing, such as `sneaker`. */
  readonly kind?: string;
  /** Such as `auction`. */
  readonly way?: string;
}

export interface Fee {
  readonly rule: FeeRule;
  /** What the market keeps. Never more than the price. */
  readonly amount: number;
  /** What is left for the seller. */
  readonly rest: number;
}

const includes = (list: readonly string[] | undefined, one?: string) =>
  !list || (one !== undefined && list.includes(one));

const fits = ({ kinds, ways, from = 0 }: FeeRule, sale: Sale) =>
  includes(kinds, sale.kind) && includes(ways, sale.way) && sale.price >= from;

/** Without a rule that fits, selling is free. */
export function feeFor(
  { fees = [] }: SellingRules,
  sale: Sale,
): Fee | undefined {
  const rule = fees.find((one) => fits(one, sale));
  if (!rule) return undefined;
  const { percent, fixed = 0, least = 0, most = Infinity } = rule;
  const share = (sale.price * percent) / 100 + fixed;
  const wanted = Math.min(Math.max(share, least), most, sale.price);
  const amount = toCents(wanted);
  return { rule, amount, rest: toCents(sale.price - amount) };
}

/**
 * Rules nothing ever gets to, because one before them takes everything they
 * are for. Somebody put them in the wrong order.
 */
export function hiddenFees({ fees = [] }: SellingRules): readonly FeeRule[] {
  return fees.filter((rule, index) =>
    fees.slice(0, index).some((before) => covers(before, rule)),
  );
}

function covers(before: FeeRule, rule: FeeRule): boolean {
  const all = (wide?: readonly string[], narrow?: readonly string[]) =>
    !wide || (!!narrow && narrow.every((one) => wide.includes(one)));
  return (
    all(before.kinds, rule.kinds) &&
    all(before.ways, rule.ways) &&
    (before.from ?? 0) <= (rule.from ?? 0)
  );
}

const toCents = (amount: number) => Math.round(amount * 100) / 100;
