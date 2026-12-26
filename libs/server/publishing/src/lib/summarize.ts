import { Effect, Schema } from 'effect';
import { OpenMarket } from '@marketplace/server/open-market';

export const Summary = Schema.Struct({
  market: Schema.String,
  name: Schema.String,
  description: Schema.String,
  preset: Schema.String,
  language: Schema.String,
  theme: Schema.Record(Schema.String, Schema.String),
});

/** What the start page shows about a market. */
export const summarize = ({ definition, configuration }: OpenMarket) =>
  Effect.map(configuration, ({ market, name, language, theme }) => {
    const { description, preset } = definition;
    return { market, name, description, preset: preset.name, language, theme };
  });
