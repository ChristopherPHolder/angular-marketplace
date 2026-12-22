import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { TextSource } from '@marketplace/core/localization/contract';
import type { DemoConnection } from '@marketplace/sources/demo/connection';
import { GERMAN } from './german';
import { SPANISH } from './spanish';

const TEXTS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  // The texts in the code are English already.
  en: {},
  de: GERMAN,
  es: SPANISH,
};

/** Speaks English, German and Spanish. What a market calls differently wins in its own language. */
export function createDemoLocalizationSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): TextSource {
  const { configuration } = connection.market(market);
  const own = baseOf(configuration.language);
  return {
    async translation({ language }) {
      const found = baseOf(language);
      const texts = TEXTS[found];
      if (!texts) throw new ApiError(404, `Nobody here speaks ${language}`);
      return {
        language: found,
        texts: { ...texts, ...(found === own && configuration.texts) },
      };
    },
  };
}

/** `de` for `de-AT`: one German is enough for everybody. */
function baseOf(language: string): string {
  return language.toLowerCase().split('-')[0];
}
