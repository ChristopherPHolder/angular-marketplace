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

/** As text, so nothing gets lost on the way: `"129.50"`. */
export interface Decimal {
  readonly amount: string;
  readonly currency: string;
}
export const fromDecimal = ({ amount, currency }: Decimal): Money => ({
  amount: Number(amount),
  currency,
});
export const toDecimal = ({ amount, currency }: Money): Decimal => ({
  amount: amount.toFixed(2),
  currency,
});

/** One cell with everything in it. */
export const fromJson = (text: string): AttributeValues => JSON.parse(text);
export const toJson = (values: AttributeValues): string =>
  JSON.stringify(values);

/** Milliseconds since 1970. */
export const fromMillis = (milliseconds: number): string =>
  new Date(milliseconds).toISOString();
export const toMillis = (moment: string): number => Date.parse(moment);

export interface Point {
  readonly lat: number;
  readonly lng: number;
}
export const fromPoint = ({ lat, lng }: Point): Coordinates => ({
  latitude: lat,
  longitude: lng,
});
export const toPoint = ({ latitude, longitude }: Coordinates): Point => ({
  lat: latitude,
  lng: longitude,
});

/** Their `812` is `partner-marketplace:812` everywhere else. */
export const fromOwnId = (id: string): string => `partner-marketplace:${id}`;
/** Theirs again. Without the name of the source it already is. */
export const toOwnId = (id: string): string =>
  id.replace(/^partner-marketplace:/, '');

/** Reads their word for something. What the partner marketplace invents later becomes `otherwise`. */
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
