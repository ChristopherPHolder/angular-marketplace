import { MarketConfiguration, PageConfiguration } from './market-configuration';

/** Any part of a configuration, also of its pages. */
export type ConfigurationLayer = {
  readonly pages?: Readonly<Record<string, Partial<PageConfiguration>>>;
} & {
  readonly [K in Exclude<
    keyof MarketConfiguration,
    'pages'
  >]?: MarketConfiguration[K] extends string | readonly unknown[]
    ? MarketConfiguration[K]
    : Partial<MarketConfiguration[K]>;
};

const EMPTY: MarketConfiguration = {
  market: '',
  name: '',
  language: 'en',
  currency: 'EUR',
  theme: {},
  texts: {},
  modules: [],
  catalog: {},
  navigation: [],
  frame: 'header-and-footer',
  frameOptions: {},
  pages: {},
  interactions: {},
  notifications: [],
  experiments: {},
};

/**
 * Lays settings over each other, and a later layer wins.
 * Objects are combined; lists and single values are replaced.
 */
export function mergeConfiguration(
  ...layers: readonly ConfigurationLayer[]
): MarketConfiguration {
  return layers.reduce<MarketConfiguration>(
    (merged, layer) => mergeValues(merged, layer) as MarketConfiguration,
    EMPTY,
  );
}

/** The same rule for any settings, not only those of a market. */
export function mergeValues(below: unknown, above: unknown): unknown {
  if (above === undefined) return below;
  if (!isObject(below) || !isObject(above)) return above;
  const merged: Record<string, unknown> = { ...below };
  for (const [key, value] of Object.entries(above)) {
    merged[key] = mergeValues(below[key], value);
  }
  return merged;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
