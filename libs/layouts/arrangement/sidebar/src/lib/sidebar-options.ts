import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a main part with a sidebar. */
export interface SidebarOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** Where the sidebar is on a desktop. */
  readonly side: 'start' | 'end';
  /** How wide the sidebar is. */
  readonly width: 'narrow' | 'medium' | 'wide';
  /** Keep the sidebar in view while the main part scrolls. */
  readonly sticky: boolean;
  /** A phone folds the sidebar below the main part. This starts it unfolded. */
  readonly openOnPhone: boolean;
}

export const SIDEBAR_DEFAULTS: SidebarOptions = {
  gap: 'medium',
  side: 'end',
  width: 'medium',
  sticky: true,
  openOnPhone: false,
};

/** In units of `--space`. */
export const GAP_SIZES: Readonly<Record<SidebarOptions['gap'], number>> = {
  none: 0,
  small: 2,
  medium: 4,
  large: 8,
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readSidebarOptions(options: Options): SidebarOptions {
  const defaults = SIDEBAR_DEFAULTS;
  return {
    gap: oneOf(
      options['gap'],
      ['none', 'small', 'medium', 'large'],
      defaults.gap,
    ),
    side: oneOf(options['side'], ['start', 'end'], defaults.side),
    width: oneOf(
      options['width'],
      ['narrow', 'medium', 'wide'],
      defaults.width,
    ),
    sticky: yesOrNo(options['sticky'], defaults.sticky),
    openOnPhone: yesOrNo(options['openOnPhone'], defaults.openOnPhone),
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
