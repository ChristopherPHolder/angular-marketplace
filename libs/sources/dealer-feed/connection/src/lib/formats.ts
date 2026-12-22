import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { AttributeValues } from '@marketplace/core/catalog/util';
import type { Coordinates } from '@marketplace/toolkit/geometry';

/** Only where it is. Every picture they send has the same size. */
export const fromAddress = (src: string): Picture => ({
  src,
  alt: '',
  width: 960,
  height: 720,
});
export const toAddress = ({ src }: Picture): string => src;

/** `129,50 EUR` */
export const fromComma = (text: string): Money => {
  const [amount, currency] = text.split(' ');
  return { amount: Number(amount.replace(',', '.')), currency };
};
export const toComma = ({ amount, currency }: Money): string =>
  `${amount.toFixed(2).replace('.', ',')} ${currency}`;

/** A cell only holds text. */
export const fromDigits = (text: string): number => Number(text);
export const toDigits = (value: number): string => String(value);

/** Only the day, such as `09.03.2026`. */
export const fromDotted = (day: string): string =>
  `${day.split('.').reverse().join('-')}T00:00:00.000Z`;
export const toDotted = (moment: string): string =>
  new Date(moment).toISOString().slice(0, 10).split('-').reverse().join('.');

/** One cell with everything in it. */
export const fromJson = (text: string): AttributeValues => JSON.parse(text);
export const toJson = (values: AttributeValues): string =>
  JSON.stringify(values);

/** `44.12 -30.21` */
export const fromLatLng = (text: string): Coordinates => {
  const [latitude, longitude] = text.split(' ').map(Number);
  return { latitude, longitude };
};
export const toLatLng = ({ latitude, longitude }: Coordinates): string =>
  `${latitude} ${longitude}`;

/** `front|detail` */
export const fromPiped = (text: string): readonly string[] =>
  text.split('|').filter(Boolean);
export const toPiped = (all: readonly string[]): string => all.join('|');

export const fromYesNo = (text: 'Y' | 'N'): boolean => text === 'Y';
export const toYesNo = (value: boolean): 'Y' | 'N' => (value ? 'Y' : 'N');

/** Their `812` is `dealer-feed:812` everywhere else. */
export const fromOwnId = (id: string): string => `dealer-feed:${id}`;
/** Theirs again. Without the name of the source it already is. */
export const toOwnId = (id: string): string => id.replace(/^dealer-feed:/, '');

/** Reads their word for something. What the dealer feed invents later becomes `otherwise`. */
export function ourWord<Ours extends string>(
  theirs: Readonly<Record<Ours, string>>,
  word: string,
  otherwise: Ours,
): Ours {
  return (
    (Object.keys(theirs) as Ours[]).find((ours) => theirs[ours] === word) ??
    otherwise
  );
}
