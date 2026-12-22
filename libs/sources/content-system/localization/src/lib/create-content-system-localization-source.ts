import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { TextSource } from '@marketplace/core/localization/contract';
import type { ContentSystemConnection } from '@marketplace/sources/content-system/connection';

/** The texts of the app, as a client's own editors translate them. */
export function createContentSystemLocalizationSource(
  market: MarketConfiguration,
  connection: ContentSystemConnection,
): TextSource {
  const account = connection.account(market);
  return {
    async translation({ language }) {
      for (const wanted of [language, language.split('-')[0]]) {
        const texts = await account.texts(wanted);
        if (texts) {
          return {
            language: wanted,
            texts: { ...texts, ...ownWords(market, wanted) },
          };
        }
      }
      throw new ApiError(404, `Nobody translated this into ${language}`);
    },
  };
}

/** What a market calls differently is in its own language, and stronger than any translation. */
function ownWords({ language, texts }: MarketConfiguration, wanted: string) {
  return language.split('-')[0] === wanted.split('-')[0] ? texts : {};
}
