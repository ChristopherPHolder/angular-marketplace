import {
  FilterValue,
  FilterValues,
  numberIn,
} from '@marketplace/core/catalog/util';

const DAY = 24 * 60 * 60 * 1000;
const IS_DAY = /^\d{4}-\d{2}-\d{2}$/;
/** A filter for what has nothing there, such as a case nobody took. */
export const NOTHING_THERE = '-';

/**
 * Reads the filters of a list, which are texts because they stand in addresses:
 * `open` is exactly that, `open,countered` one of them, `100..500` and
 * `2026-03-01..` a range with both ends in it, and `-` nothing at all.
 */
export function askedFilters(
  filters: Readonly<Record<string, string>> = {},
): FilterValues {
  return Object.fromEntries(
    Object.entries(filters).map(([name, asked]) => [name, readFilter(asked)]),
  );
}

function readFilter(asked: string): FilterValue {
  if (asked === NOTHING_THERE) return false;
  const [from, to, ...more] = asked.split('..');
  if (to !== undefined && !more.length) {
    const [min, max] = [numberOf(from), numberOf(to)];
    if (min !== undefined || max !== undefined) {
      // The last day counts until it is over.
      return { min, max: max && IS_DAY.test(to) ? max + DAY - 1 : max };
    }
  }
  // A place can have a comma in its name.
  return [...new Set([asked, ...asked.split(',')])];
}

function numberOf(text: string): number | undefined {
  if (!text.trim()) return undefined;
  const number = Number(text);
  return Number.isNaN(number) ? numberIn(text) : number;
}
