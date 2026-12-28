import { Schema, SchemaGetter, Struct } from 'effect';
import {
  MarketConfiguration,
  Options,
} from '@marketplace/core/configuration/util';
import { oneOf, textUpTo } from '@marketplace/server/http';
import {
  addresses,
  consent,
  legal,
  loyalty,
  rendering,
  search,
  selling,
} from './schemas/business';
import { identity } from './schemas/identity';
import { catalog, menuItem, page, things } from './schemas/layout';
import {
  byName,
  currency,
  interactions,
  label,
  language,
  list,
  options,
  path,
  texts,
  theme,
} from './schemas/parts';
import { audience, test } from './schemas/people';

/** A part of a configuration that is saved as a whole. The address of a market never changes. */
export type SectionName = Exclude<keyof MarketConfiguration, 'market'>;

export type Changes = Partial<Omit<MarketConfiguration, 'market'>>;

/** Who looks after each section: `studio/<domain>`. */
const OWNERS: Readonly<Record<SectionName, string>> = {
  name: 'markets',
  language: 'markets',
  currency: 'markets',
  theme: 'themes',
  texts: 'texts',
  translations: 'texts',
  modules: 'modules',
  rules: 'modules',
  catalog: 'catalog',
  things: 'catalog',
  navigation: 'navigation',
  frame: 'layouts',
  frameOptions: 'layouts',
  pages: 'layouts',
  interactions: 'interactions',
  notifications: 'notification-rules',
  experiments: 'experiments',
  consent: 'markets',
  selling: 'selling-rules',
  search: 'search-tuning',
  legal: 'legal',
  addresses: 'web-addresses',
  audiences: 'audience-rules',
  tests: 'experiments',
  loyalty: 'markets',
  identity: 'markets',
  rendering: 'markets',
};

export const SECTIONS = Object.keys(OWNERS) as readonly SectionName[];

export const permissionToChange = (section: SectionName) =>
  `studio.${OWNERS[section]}.manage`;

/** What each section may hold. Names that don't exist are skipped by the app. */
const SCHEMAS = {
  name: label(60),
  language,
  currency,
  theme,
  texts: texts(3000),
  translations: byName(texts(3000), 20),
  modules: list(path, 500),
  // By module. Each domain replaces what makes no sense.
  rules: byName(options, 500),
  catalog,
  things,
  navigation: list(menuItem(2), 30),
  frame: path,
  frameOptions: options,
  pages: byName(page, 400),
  interactions,
  notifications: list(
    Schema.Struct({
      topic: textUpTo(80),
      show: oneOf(['toast', 'banner', 'inbox', 'nothing']),
    }),
    100,
  ),
  experiments: byName(textUpTo(60), 40),
  consent,
  selling,
  search,
  legal,
  addresses,
  audiences: list(audience, 60),
  tests: list(test, 40),
  loyalty,
  identity,
  rendering,
} satisfies {
  readonly [Name in SectionName]: Schema.Codec<
    Exclude<MarketConfiguration[Name], undefined>,
    unknown
  >;
};

/** What a section may hold, for whoever fills in only some of them. */
export const schemaOf = <Name extends SectionName>(section: Name) =>
  SCHEMAS[section];

/** `null` gives a section back to what is published. */
const Sections = Schema.Struct(SCHEMAS)
  .mapFields(Struct.map(Schema.NullOr))
  .mapFields(Struct.map(Schema.optionalKey));

/** At least one of something. What isn't a section is left out. */
export const changesSchema = Schema.Record(Schema.String, Schema.Json)
  .check(Schema.isMinProperties(1))
  .pipe(
    Schema.decodeTo(Sections, {
      decode: SchemaGetter.passthrough({ strict: false }),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  );

export function isSame(section: string, one: unknown, other: unknown): boolean {
  const [first, second] = [one, other].map((value) =>
    // Which modules are on, not in which order somebody switched them on.
    JSON.stringify(
      section === 'modules' ? [...(value as string[])].sort() : sorted(value),
    ),
  );
  return first === second;
}

/** The order of names means nothing, the order of a list does. */
function sorted(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sorted);
  if (typeof value !== 'object' || value === null) return value;
  const entries = Object.entries(value as Options);
  return Object.fromEntries(
    entries
      .sort(([one], [other]) => (one < other ? -1 : 1))
      .map(([name, inside]) => [name, sorted(inside)]),
  );
}
