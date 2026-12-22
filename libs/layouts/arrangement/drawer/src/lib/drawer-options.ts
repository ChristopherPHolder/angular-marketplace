import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a drawer. */
export interface DrawerOptions {
  /** On the button and above the content. Empty takes the name of the first widget. */
  readonly label: string;
  /** Which side of a desktop it comes from. */
  readonly side: 'start' | 'end';
  /** How wide it is on a desktop. */
  readonly width: 'narrow' | 'medium' | 'wide';
  /** How much of a phone it covers at first. */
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
    label: words(options['label'], defaults.label),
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

function words(value: unknown, otherwise: string): string {
  return typeof value === 'string' ? value.trim() : otherwise;
}

function oneOf<T extends string>(
  value: unknown,
  choices: readonly T[],
  otherwise: T,
): T {
  return choices.find((choice) => choice === value) ?? otherwise;
}
