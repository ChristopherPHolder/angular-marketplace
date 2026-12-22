import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a pop-up. */
export interface PopUpOptions {
  /** On the button and above the content. Empty takes the name of the first widget. */
  readonly label: string;
  /** Only with its button, or also by itself. */
  readonly opens: 'by-button' | 'by-itself';
  /** How many seconds it waits before it opens by itself. */
  readonly delay: number;
  /** How wide it is. On a phone it always fills the screen. */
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
    label:
      typeof options['label'] === 'string'
        ? options['label'].trim()
        : defaults.label,
    opens: oneOf(options['opens'], ['by-button', 'by-itself'], defaults.opens),
    delay: between(0, options['delay'], 60, defaults.delay),
    size: oneOf(options['size'], ['small', 'medium', 'large'], defaults.size),
  };
}

/** In pixels. */
export const POP_UP_WIDTHS: Readonly<Record<PopUpOptions['size'], number>> = {
  small: 400,
  medium: 560,
  large: 860,
};

const oneOf = <T>(value: unknown, choices: readonly T[], otherwise: T) =>
  choices.find((choice) => choice === value) ?? otherwise;

const between = (least: number, value: unknown, most: number, other: number) =>
  Number.isFinite(value)
    ? Math.min(most, Math.max(least, value as number))
    : other;
