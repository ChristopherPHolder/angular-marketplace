/**
 * What kind of number a market asks for: `percent` is 40 for 40%, `year` has four
 * digits and nothing between them, and `count` is how many of something there are.
 */
export const NUMBER_FORMATS = ['plain', 'percent', 'year', 'count'] as const;
export type NumberFormat = (typeof NUMBER_FORMATS)[number];

/** @param settings what the market wrote down for the attribute */
export function formatOf(settings: unknown): NumberFormat {
  const { format } = partsOf(settings);
  return NUMBER_FORMATS.find((one) => one === format) ?? 'plain';
}

/** Some sources send numbers as text. */
export function readNumber(value: unknown): number | undefined {
  const isWritten =
    typeof value === 'string' && /^-?\d+(\.\d+)?\s*%?$/.test(value.trim());
  const number = isWritten ? parseFloat(value) : value;
  return typeof number === 'number' && Number.isFinite(number)
    ? number
    : undefined;
}

/** Nothing when it can't be one: nobody has half a chair, and the year 20 is a typing mistake. */
export function readAs(
  value: unknown,
  format: NumberFormat,
): number | undefined {
  const number = readNumber(value);
  if (number === undefined) return undefined;
  if (format === 'count') {
    return Number.isInteger(number) && number >= 0 ? number : undefined;
  }
  if (format === 'year') {
    return Number.isInteger(number) && number >= 1000 && number <= 9999
      ? number
      : undefined;
  }
  return number;
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}
