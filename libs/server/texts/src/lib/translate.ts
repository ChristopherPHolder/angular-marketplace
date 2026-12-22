import {
  TextSource,
  Translation,
} from '@marketplace/core/localization/contract';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { HttpError } from '@marketplace/server/http';
import { de } from './de';
import { es } from './es';
import { Words, allWords } from './words';

const OURS: Readonly<Record<string, Words>> = {
  en: {},
  de: allWords(de),
  es: allWords(es),
};

/** What a market says about its texts, and who else may know some. */
export interface SpeakingMarket {
  readonly configuration: MarketConfiguration;
  readonly data: { service<Contract>(kind: string): Contract | undefined };
}

/** The source's words, then the app's own, then what the market says its own way. */
export async function translate(
  { configuration, data }: SpeakingMarket,
  wanted: string,
): Promise<Translation> {
  const language = wanted.split('-')[0]?.toLowerCase() ?? '';
  if (!Object.hasOwn(OURS, language)) {
    throw new HttpError(404, "We don't speak this language here");
  }
  const { market, texts, translations } = configuration;
  const fromSource = await data
    .service<TextSource>('localization')
    ?.translation({ market, language })
    .catch(() => undefined);
  // What a market changes is in its own language. For others it has translations.
  const isOwn = configuration.language.startsWith(language);
  return {
    language,
    texts: {
      ...fromSource?.texts,
      ...OURS[language],
      ...(isOwn ? texts : translations?.[language]),
    },
  };
}
