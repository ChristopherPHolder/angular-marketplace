import { schemaOf } from '@marketplace/server/versions';
import { MarketDefinition, Preset } from '@marketplace/server/markets';
import { OpenMarket } from '@marketplace/server/open-market';

/** What somebody in the studio says about a market they open. */
export interface NewMarket {
  /** Its address. */
  readonly market: string;
  readonly name: string;
  readonly description: string;
  readonly language: string;
  readonly currency: string;
  readonly preset: string;
  /** A market that is there already. */
  readonly like: string;
}

/** Below the address of the server there is more than markets. */
const TAKEN = ['api', 'not-found'];

export const newMarketSchema = {
  type: 'object',
  additionalProperties: false,
  required: [
    'market',
    'name',
    'description',
    'language',
    'currency',
    'preset',
    'like',
  ],
  properties: {
    market: {
      type: 'string',
      maxLength: 40,
      pattern: '^[a-z0-9]+(-[a-z0-9]+)*$',
      not: { enum: TAKEN },
    },
    name: schemaOf('name'),
    description: { type: 'string', maxLength: 200 },
    language: schemaOf('language'),
    currency: schemaOf('currency'),
    preset: { type: 'string', maxLength: 60 },
    like: { type: 'string', maxLength: 40 },
  },
} as const;

/**
 * It looks like its preset and does business like another market: the same
 * modules, things to sell, menu, colors and sources. The words of the other
 * market stay where they are.
 */
export function defineMarket(
  { market, name, description, language, currency }: NewMarket,
  preset: Preset,
  like: Pick<OpenMarket, 'configuration' | 'definition'>,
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
