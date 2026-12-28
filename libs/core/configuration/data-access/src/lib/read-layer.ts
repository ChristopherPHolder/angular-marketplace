import {
  ConfigurationLayer,
  ListingType,
  MarketConfiguration,
  OwnedKind,
} from '@marketplace/core/configuration/util';
import { readSlots } from './read-slots';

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
/** Everybody has a level, so there has to be one without any points. */
const isLoyalty = (value: unknown) =>
  isObject(value) &&
  isMissingOr(value['levels'], (levels) =>
    levels.some((level) => isObject(level) && level['from'] === 0),
  ) &&
  isMissingOr(value['rewards'], (rewards) => rewards.every(isObject));
const isMissingOr = (
  value: unknown,
  isRight: (list: readonly unknown[]) => boolean,
) => value === undefined || (Array.isArray(value) && isRight(value));
const isListingType = (value: unknown): value is ListingType =>
  isObject(value) && isText(value['label']) && isList(value['attributes']);

const isRules = (value: unknown) =>
  isObject(value) && Object.values(value).every(isObject);

/** A kind of something nobody can use must not take the others with it. */
function readCatalog(catalog: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(catalog).flatMap(([name, type]) => {
      if (!isListingType(type)) return [];
      const { slots, ...rest } = type;
      return [
        [name, isObject(slots) ? { ...rest, slots: readSlots(slots) } : rest],
      ];
    }),
  );
}

/** A page nobody can draw starts the way it does without a market. */
function readPages(pages: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(pages).flatMap(([name, page]) =>
      isObject(page) && isText(page['template'])
        ? [[name, { ...page, slots: readSlots(page['slots']) }]]
        : [],
    ),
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
  rules: isRules,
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
  selling: isObject,
  search: isObject,
  legal: isObject,
  addresses: isObject,
  audiences: isList,
  tests: isList,
  loyalty: isLoyalty,
  identity: isObject,
  rendering: isObject,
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
  const { catalog, pages, things } = layer;
  return {
    ...layer,
    ...(isObject(catalog) ? { catalog: readCatalog(catalog) } : {}),
    ...(isObject(pages) ? { pages: readPages(pages) } : {}),
    ...(isObject(things) ? { things: readThings(things) } : {}),
  };
}
