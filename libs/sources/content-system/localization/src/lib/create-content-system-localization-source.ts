import { Effect } from 'effect';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { TextSource } from '@marketplace/core/localization/contract';
import { NotFound, OnServer } from '@marketplace/core/sources/util';
import type { ContentSystemConnection } from '@marketplace/sources/content-system/connection';

/** The texts of the app, as a client's own editors translate them. */
export function createContentSystemLocalizationSource(
  market: MarketConfiguration,
  connection: ContentSystemConnection,
): OnServer<TextSource> {
  const account = connection.account(market);
  return {
    translation: Effect.fnUntraced(function* ({ language }) {
      for (const wanted of [language, language.split('-')[0]]) {
        const texts = yield* account.texts(wanted);
        if (texts) {
          return {
            language: wanted,
            texts: { ...texts, ...ownWords(market, wanted) },
          };
        }
      }
      return yield* new NotFound({
        message: `Nobody translated this into ${language}`,
      });
    }),
  };
}

/** What a market calls differently is in its own language, and stronger than any translation. */
function ownWords({ language, texts }: MarketConfiguration, wanted: string) {
  return language.split('-')[0] === wanted.split('-')[0] ? texts : {};
}
