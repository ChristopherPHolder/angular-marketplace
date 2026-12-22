import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a drawer. */
export interface DrawerOptions {
  /** On the button and above the content. Empty takes the name of the first widget. */
  readonly label: string;
  /** Which side it comes from. On a phone it always comes from below. */
  readonly side: 'start' | 'end';
  /** How wide it is when there is room. */
  readonly width: 'narrow' | 'medium' | 'wide';
  /** How much of a phone it covers. */
  readonly phoneHeight: 'half' | 'most';
}

export const DRAWER_DEFAULTS: DrawerOptions = {
  label: '',
  side: 'end',
  width: 'medium',
  phoneHeight: 'half',
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readDrawerOptions(options: Options): DrawerOptions {
  const defaults = DRAWER_DEFAULTS;
  return {
    label:
      typeof options['label'] === 'string'
        ? options['label'].trim()
        : defaults.label,
    side: oneOf(options['side'], ['start', 'end'], defaults.side),
    width: oneOf(
      options['width'],
      ['narrow', 'medium', 'wide'],
      defaults.width,
    ),
    phoneHeight: oneOf(
      options['phoneHeight'],
      ['half', 'most'],
      defaults.phoneHeight,
    ),
  };
}

/** In pixels. */
export const DRAWER_WIDTHS: Readonly<Record<DrawerOptions['width'], number>> = {
  narrow: 320,
  medium: 420,
  wide: 640,
};

const oneOf = <T>(value: unknown, choices: readonly T[], otherwise: T) =>
  choices.find((choice) => choice === value) ?? otherwise;
