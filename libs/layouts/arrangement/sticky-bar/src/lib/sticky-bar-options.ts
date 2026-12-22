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
    shownOnPhone: whole(options['shownOnPhone'], 1, 3, defaults.shownOnPhone),
    hideOnScrollDown: yesOrNo(
      options['hideOnScrollDown'],
      defaults.hideOnScrollDown,
    ),
  };
}

function oneOf<T extends string>(
  value: unknown,
  choices: readonly T[],
  otherwise: T,
): T {
  return choices.find((choice) => choice === value) ?? otherwise;
}

function yesOrNo(value: unknown, otherwise: boolean): boolean {
  return typeof value === 'boolean' ? value : otherwise;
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
