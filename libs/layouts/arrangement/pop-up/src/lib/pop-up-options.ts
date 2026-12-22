import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a pop-up. */
export interface PopUpOptions {
  /** On the button and above the content. Empty takes the name of the first widget. */
  readonly label: string;
  /** Only with its button, or also by itself. */
  readonly opens: 'by-button' | 'by-itself';
  /** How many seconds it waits before it opens by itself. */
  readonly delay: number;
  /** How wide it is on a desktop. */
  readonly size: 'small' | 'medium' | 'large';
}

export const POP_UP_DEFAULTS: PopUpOptions = {
  label: '',
  opens: 'by-button',
  delay: 10,
  size: 'medium',
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readPopUpOptions(options: Options): PopUpOptions {
  const defaults = POP_UP_DEFAULTS;
  return {
    label: words(options['label'], defaults.label),
    opens: oneOf(options['opens'], ['by-button', 'by-itself'], defaults.opens),
    delay: whole(options['delay'], 0, 60, defaults.delay),
    size: oneOf(options['size'], ['small', 'medium', 'large'], defaults.size),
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

function whole(
  value: unknown,
  least: number,
  most: number,
  otherwise: number,
): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(most, Math.max(least, Math.round(value)))
    : otherwise;
}
