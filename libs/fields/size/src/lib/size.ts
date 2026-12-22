export function readSize(value: unknown): string | undefined {
  return typeof value === 'number' ? String(value) : textIn(value);
}

/** Letters in the order of the shelf. Numbers sort by themselves. */
const LETTERS = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'];

/** From small to large, however the market or the filter lists them. */
export function sortSizes(sizes: readonly string[]): string[] {
  const place = (size: string) => LETTERS.indexOf(size.toUpperCase());
  return [...sizes].sort(
    (one, other) =>
      place(one) - place(other) ||
      one.localeCompare(other, 'en', { numeric: true }),
  );
}

/** Sizes most markets need, to start from. */
export const SIZE_CHARTS: readonly {
  readonly name: string;
  readonly unit?: string;
  readonly sizes: readonly string[];
}[] = [
  { name: 'Letters', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
  {
    name: 'European shoes',
    unit: 'EU',
    sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'],
  },
  {
    name: 'British shoes',
    unit: 'UK',
    sizes: ['3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
  },
];

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
