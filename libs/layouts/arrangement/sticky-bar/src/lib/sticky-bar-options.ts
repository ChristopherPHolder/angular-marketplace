import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a sticky bar. */
export interface StickyBarOptions {
  /** At the bottom until you reach its place on the page, or at the top once you are past it. */
  readonly edge: 'top' | 'bottom';
  /** Show a button that takes it away. */
  readonly closable: boolean;
  /** How many widgets a phone shows. The others open with a button. */
  readonly shownOnPhone: number;
  /** On a phone, slide away while scrolling down and come back on the way up. */
  readonly hideOnScrollDown: boolean;
}

export const STICKY_BAR_DEFAULTS: StickyBarOptions = {
  edge: 'bottom',
  closable: false,
  shownOnPhone: 2,
  hideOnScrollDown: false,
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readStickyBarOptions(options: Options): StickyBarOptions {
  const defaults = STICKY_BAR_DEFAULTS;
  return {
    edge: oneOf(options['edge'], ['top', 'bottom'], defaults.edge),
    closable: yesOrNo(options['closable'], defaults.closable),
    shownOnPhone: between(1, options['shownOnPhone'], 3, defaults.shownOnPhone),
    hideOnScrollDown: yesOrNo(
      options['hideOnScrollDown'],
      defaults.hideOnScrollDown,
    ),
  };
}

const oneOf = <T>(value: unknown, choices: readonly T[], otherwise: T) =>
  choices.find((choice) => choice === value) ?? otherwise;

const yesOrNo = (value: unknown, otherwise: boolean) =>
  typeof value === 'boolean' ? value : otherwise;

const between = (least: number, value: unknown, most: number, other: number) =>
  Number.isFinite(value)
    ? Math.min(most, Math.max(least, value as number))
    : other;
