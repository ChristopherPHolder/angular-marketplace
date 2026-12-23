/** One line in the studio. */
export interface ConfigurationCheckThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface ConfigurationCheckOptions {
  readonly title: string;
  readonly rows: readonly ConfigurationCheckThing[];
}

export const CONFIGURATION_CHECK_DEFAULTS: ConfigurationCheckOptions = {
  title: 'Check the configuration',
  rows: [
    {
      name: 'Parts fit together',
      text: 'Mount, power and size',
    },
    {
      name: 'Quantities match',
      text: 'One set of fixings per unit',
    },
    {
      name: 'Delivery is possible',
      text: 'Weight and dimensions',
    },
  ],
};

/** Fills the gaps. */
export function readConfigurationCheckOptions(
  options: Partial<ConfigurationCheckOptions> = {},
): ConfigurationCheckOptions {
  return { ...CONFIGURATION_CHECK_DEFAULTS, ...options };
}
