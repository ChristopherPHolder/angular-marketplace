import {
  ConfigurationLayer,
  ListingType,
  MarketConfiguration,
  OwnedKind,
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

/** Half an answer to this one is none: it decides what may be remembered. */
const isConsent = (value: unknown) =>
  isObject(value) &&
  (value['purposes'] === undefined || isList(value['purposes']));
const isListingType = (value: unknown): value is ListingType =>
  isObject(value) && isText(value['label']) && isList(value['attributes']);
const isSlots = (value: unknown) =>
  isObject(value) && Object.values(value).every(isList);

/** A kind of something nobody can use must not take the others with it. */
function readCatalog(catalog: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(catalog).flatMap(([name, type]) => {
      if (!isListingType(type)) return [];
      const { slots, ...rest } = type;
      return [[name, isSlots(slots) ? { ...rest, slots } : rest]];
    }),
  );
}

/** Without a list that makes sense, something goes with everything. */
function readThings(things: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(readCatalog(things)).map(([name, type]) => {
      const { goesWith, ...rest } = type as OwnedKind;
      return [
        name,
        isList(goesWith) && goesWith?.every(isText)
          ? { ...rest, goesWith }
          : rest,
      ];
    }),
  );
}

/** What each setting has to be, so the code that uses it can rely on that. */
const CHECKS: Record<keyof MarketConfiguration, (value: unknown) => boolean> = {
  market: isText,
  name: isText,
  language: isLanguage,
  currency: (value) => isText(value) && /^[A-Z]{3}$/.test(String(value)),
  theme: isObject,
  texts: isObject,
  translations: isObject,
  modules: isList,
  catalog: isObject,
  things: isObject,
  navigation: isList,
  frame: isText,
  frameOptions: isObject,
  pages: isObject,
  interactions: isObject,
  notifications: isList,
  experiments: isObject,
  consent: isConsent,
};

/**
 * Leaves out what the app doesn't know or can't use, so the defaults take its place.
 * Names of widgets, templates and theme values are checked where they are used.
 */
export function readLayer(answer: unknown): ConfigurationLayer {
  if (!isObject(answer)) return {};
  const layer = Object.fromEntries(
    Object.entries(CHECKS).flatMap(([setting, isUsable]) =>
      isUsable(answer[setting]) ? [[setting, answer[setting]]] : [],
    ),
  );
  const { catalog, things } = layer;
  return {
    ...layer,
    ...(isObject(catalog) ? { catalog: readCatalog(catalog) } : {}),
    ...(isObject(things) ? { things: readThings(things) } : {}),
  };
}
