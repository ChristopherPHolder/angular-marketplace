import { OpenMarket } from '@marketplace/server/open-market';

const text = { type: 'string' } as const;

export const summary = {
  type: 'object',
  properties: {
    market: text,
    name: text,
    description: text,
    preset: text,
    language: text,
    theme: { type: 'object', additionalProperties: text },
  },
} as const;

/** What the start page shows about a market. */
export function summarize({ definition, configuration }: OpenMarket) {
  const { market, name, language, theme } = configuration;
  const { description, preset } = definition;
  return { market, name, description, preset: preset.name, language, theme };
}
