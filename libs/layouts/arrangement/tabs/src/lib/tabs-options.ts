import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about tabs. */
export interface TabsOptions {
  /** Where the tabs are when there is room. In a narrow place they are always above. */
  readonly position: 'top' | 'side';
  /** How it shows which tab is open. */
  readonly look: 'underline' | 'filled';
  /** Whether the arrow keys open a tab, or only move to it until Enter. */
  readonly activate: 'automatic' | 'manual';
}

export const TABS_DEFAULTS: TabsOptions = {
  position: 'top',
  look: 'underline',
  activate: 'automatic',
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
  };
}

const oneOf = <T>(value: unknown, choices: readonly T[], otherwise: T) =>
  choices.find((choice) => choice === value) ?? otherwise;
