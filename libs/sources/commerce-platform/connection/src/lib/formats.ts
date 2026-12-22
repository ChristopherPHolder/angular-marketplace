import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { AttributeValues } from '@marketplace/core/catalog/util';
import type { Coordinates } from '@marketplace/toolkit/geometry';

export interface Cents {
  readonly amount_cents: number;
  readonly currency_code: string;
}
export const fromCents = ({ amount_cents, currency_code }: Cents): Money => ({
  amount: amount_cents / 100,
  currency: currency_code,
});
export const toCents = ({ amount, currency }: Money): Cents => ({
  amount_cents: Math.round(amount * 100),
  currency_code: currency,
});

export interface Image {
  readonly url: string;
  readonly alt_text: string | null;
  readonly dimensions: readonly [width: number, height: number];
}
export const fromImage = ({
  url,
  alt_text,
  dimensions: [width, height],
}: Image): Picture => ({
  src: url,
  alt: alt_text ?? '',
  width,
  height,
});
export const toImage = ({ src, alt, width, height }: Picture): Image => ({
  url: src,
  alt_text: alt || null,
  dimensions: [width, height],
});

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

/** Any value fits, because it is written down as JSON. */
export interface Spec {
  readonly key: string;
  readonly value: string;
}
export const fromSpecs = (specs: readonly Spec[]): AttributeValues =>
  Object.fromEntries(specs.map(({ key, value }) => [key, JSON.parse(value)]));
export const toSpecs = (values: AttributeValues): readonly Spec[] =>
  Object.entries(values).map(([key, value]) => ({
    key,
    value: JSON.stringify(value),
  }));

/** Their `812` is `commerce-platform:812` everywhere else. */
export const fromOwnId = (id: string): string => `commerce-platform:${id}`;
/** Theirs again. Without the name of the source it already is. */
export const toOwnId = (id: string): string =>
  id.replace(/^commerce-platform:/, '');

/** Reads their word for something. What the shop system invents later becomes `otherwise`. */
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
