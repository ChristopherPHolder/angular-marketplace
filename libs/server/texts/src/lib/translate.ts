import { Effect } from 'effect';
import {
  TextSource,
  Translation,
} from '@marketplace/core/localization/contract';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { OnServer } from '@marketplace/core/sources/util';
import { NotFound } from '@marketplace/server/http';
import { de } from './de';
import { es } from './es';
import { forOne } from './for-one';
import { Words, allWords } from './words';

const OURS: Readonly<Record<string, Words>> = {
  en: forOne.en,
  de: { ...allWords(de), ...forOne.de },
  es: { ...allWords(es), ...forOne.es },
};

/** What a market says about its texts, and who else may know some. */
export interface SpeakingMarket {
  readonly configuration: Effect.Effect<MarketConfiguration>;
  readonly data: { service<Contract>(kind: string): Contract | undefined };
}

/** The source's words, then the app's own, then what the market says its own way. */
export const translate = Effect.fn('translate')(function* (
  { configuration, data }: SpeakingMarket,
  wanted: string,
) {
  const language = wanted.split('-')[0]?.toLowerCase() ?? '';
  if (!Object.hasOwn(OURS, language)) {
    return yield* new NotFound({
      message: "We don't speak this language here",
    });
  }
  const about = yield* configuration;
  const { market, texts, translations } = about;
  const source = data.service<OnServer<TextSource>>('localization');
  // Without its words there are still ours.
  const fromSource = yield* source
    ? Effect.orElseSucceed(
        source.translation({ market, language }),
        () => undefined,
      )
    : Effect.undefined;
  // What a market changes is in its own language. For others it has translations.
  const isOwn = about.language.startsWith(language);
  const translation: Translation = {
    language,
    texts: {
      ...fromSource?.texts,
      ...OURS[language],
      ...(isOwn ? texts : translations?.[language]),
    },
  };
  return translation;
});
