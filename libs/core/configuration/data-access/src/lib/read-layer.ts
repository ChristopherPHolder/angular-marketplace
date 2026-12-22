import {
  ConfigurationLayer,
  MarketConfiguration,
} from '@marketplace/core/configuration/util';

const isText = (value: unknown) => typeof value === 'string';
const isList = (value: unknown) => Array.isArray(value);
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isLanguage = (value: unknown) => {
  try {
    return isText(value) && Intl.getCanonicalLocales(String(value)).length > 0;
  } catch {
    return false;
  }
};

/** What each setting has to be, so the code that uses it can rely on that. */
const CHECKS: Record<keyof MarketConfiguration, (value: unknown) => boolean> = {
  market: isText,
  name: isText,
  language: isLanguage,
  currency: (value) => isText(value) && /^[A-Z]{3}$/.test(String(value)),
  theme: isObject,
  texts: isObject,
  modules: isList,
  catalog: isObject,
  navigation: isList,
  frame: (value) => isText(value) || isObject(value),
  pages: isObject,
  interactions: isObject,
  notifications: isList,
  experiments: isObject,
};

/**
 * Leaves out what the app doesn't know or can't use, so the defaults take its place.
 * Names of widgets, templates and theme values are checked where they are used.
 */
export function readLayer(answer: unknown): ConfigurationLayer {
  if (!isObject(answer)) return {};
  return Object.fromEntries(
    Object.entries(CHECKS).flatMap(([setting, isUsable]) =>
      isUsable(answer[setting]) ? [[setting, answer[setting]]] : [],
    ),
  );
}
