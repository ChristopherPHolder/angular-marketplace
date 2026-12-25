import { Schema } from 'effect';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { textUpTo } from '@marketplace/server/http';
import { MarketDefinition, Preset } from '@marketplace/server/markets';
import { schemaOf } from '@marketplace/server/versions';

/** Below the address of the server there is more than markets. */
const TAKEN = ['api', 'not-found'];

/** What somebody in the studio says about a market they open. */
export const NewMarket = Schema.Struct({
  /** Its address. */
  market: textUpTo(40).check(
    Schema.isPattern(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    Schema.makeFilter((address) => !TAKEN.includes(address), {
      expected: 'an address nobody else needs',
    }),
  ),
  name: schemaOf('name'),
  description: textUpTo(200),
  language: schemaOf('language'),
  currency: schemaOf('currency'),
  preset: textUpTo(60),
  /** A market that is there already. */
  like: textUpTo(40),
});
export type NewMarket = typeof NewMarket.Type;

/**
 * It looks like its preset and does business like another market: the same
 * modules, things to sell, menu, colors and sources. The words of the other
 * market stay where they are.
 */
export function defineMarket(
  { market, name, description, language, currency }: NewMarket,
  preset: Preset,
  like: {
    readonly configuration: MarketConfiguration;
    readonly definition: MarketDefinition;
  },
): MarketDefinition {
  const { modules, catalog, navigation, theme } = like.configuration;
  return {
    description,
    preset,
    configuration: {
      market,
      name,
      language,
      currency,
      modules,
      catalog,
      navigation,
      theme,
    },
    sources: like.definition.sources,
  };
}
