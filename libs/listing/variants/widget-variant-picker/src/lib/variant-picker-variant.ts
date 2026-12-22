import { Variant } from '@marketplace/interactions/picking-a-variant';

/** One version somebody can buy. */
export interface VariantPickerVariant extends Variant {
  readonly left: number;
  /** By value: the colour to show for it, when it has one. */
  readonly colors: Readonly<Record<string, string>>;
}

const COLOR = /\s*(#[\da-f]{6})$/i;

/** `Colour=Moss #6b7d4f; Size=M | 4 | 1`: what it is, how many are left, and its picture. */
export function readVariant([
  told = '',
  left = '0',
  picture = '',
]: readonly string[]): VariantPickerVariant {
  const pairs = told
    .split(';')
    .map((pair) => pair.split('=').map((part) => part.trim()));
  const nameOf = (value = '') => value.replace(COLOR, '');
  const options = Object.fromEntries(
    pairs.map(([name, value]) => [name, nameOf(value)]),
  );
  return {
    id: Object.values(options).join('-').toLowerCase().replaceAll(' ', '-'),
    options,
    left: Number(left),
    isAvailable: Number(left) > 0,
    ...(picture && { image: Number(picture) - 1 }),
    colors: Object.fromEntries(
      pairs.flatMap(([, value = '']) => {
        const color = COLOR.exec(value)?.[1];
        return color ? [[nameOf(value), color]] : [];
      }),
    ),
  };
}
