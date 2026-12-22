import { hasValue, numberIn, wordsIn } from '@marketplace/core/catalog/util';
import { toNumber } from '@marketplace/product/basics/util';
import { SuitedRule } from './suited-for-options';

/** Whether what a listing says keeps a rule. `undefined` when it says nothing. */
export function keepsRule(
  value: unknown,
  { is, than }: Pick<SuitedRule, 'is' | 'than'>,
): boolean | undefined {
  if (!hasValue(value)) return undefined;
  if (is === 'at-least' || is === 'at-most') {
    const limit = toNumber(than);
    const number =
      typeof value === 'string' ? toNumber(value) : numberIn(value);
    if (limit === undefined || number === undefined) return undefined;
    return is === 'at-least' ? number >= limit : number <= limit;
  }
  const words = than.split(',').map((word) => word.trim());
  const isAmong = said(value).some((word) => words.includes(word));
  return is === 'one-of' ? isAmong : !isAmong;
}

/** A yes or a no is a word too. */
const said = (value: unknown): readonly string[] =>
  typeof value === 'boolean' ? [value ? 'yes' : 'no'] : wordsIn(value);
