import type { Item } from './item';

type Described = Pick<
  Item,
  'description' | 'pictures' | 'barcode' | 'brand' | 'weight'
>;

/** What people would look for and not find. */
export function missingItemDetails({
  description,
  pictures,
  barcode,
  brand,
  weight,
}: Described): readonly string[] {
  return [
    description?.trim() ? '' : 'A description',
    pictures.length ? '' : 'A picture',
    barcode ? '' : 'A barcode',
    brand ? '' : 'A brand',
    weight ? '' : 'The weight',
  ].filter(Boolean);
}

/** From 0 to 100. */
export function itemCompleteness(item: Described): number {
  return Math.round((1 - missingItemDetails(item).length / 5) * 100);
}

/** With 8, 12, 13 or 14 digits, of which the last one follows from the others. */
export function isBarcodeValid(barcode: string): boolean {
  if (!/^(\d{8}|\d{12,14})$/.test(barcode)) return false;
  const sum = [...barcode]
    .reverse()
    .reduce(
      (all, digit, index) => all + Number(digit) * (index % 2 ? 3 : 1),
      0,
    );
  return sum % 10 === 0;
}

/** Why it can't be like this. */
export function itemProblem(item: Item): string | undefined {
  const { barcode, price, status } = item;
  if (barcode && !isBarcodeValid(barcode)) return 'This isn’t a barcode';
  if (price.amount < 0) return 'A price can’t be below zero';
  if (
    status === 'approved' &&
    missingItemDetails(item).includes('A description')
  ) {
    return 'Nobody can approve it without a description';
  }
  return undefined;
}
