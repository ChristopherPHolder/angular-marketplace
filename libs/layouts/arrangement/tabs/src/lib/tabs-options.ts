import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about tabs. */
export interface TabsOptions {
  /** Where the tabs are on a desktop. */
  readonly position: 'top' | 'side';
  /** How a desktop shows which tab is open. */
  readonly look: 'underline' | 'filled';
  /** Whether the arrow keys open a tab, or only move to it until Enter. */
  readonly activate: 'automatic' | 'manual';
  /** On a phone, end each tab with a button to the next. */
  readonly nextOnPhone: boolean;
}

export const TABS_DEFAULTS: TabsOptions = {
  position: 'top',
  look: 'underline',
  activate: 'automatic',
  nextOnPhone: true,
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readTabsOptions(options: Options): TabsOptions {
  const defaults = TABS_DEFAULTS;
  return {
    position: oneOf(options['position'], ['top', 'side'], defaults.position),
    look: oneOf(options['look'], ['underline', 'filled'], defaults.look),
    activate: oneOf(
      options['activate'],
      ['automatic', 'manual'],
      defaults.activate,
    ),
    nextOnPhone: yesOrNo(options['nextOnPhone'], defaults.nextOnPhone),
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
