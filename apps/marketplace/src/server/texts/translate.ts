import {
  TextSource,
  Translation,
} from '@marketplace/core/localization/contract';
import { HttpError } from '../http/http-error';
import { OpenMarket } from '../markets/open-market';
import { de } from './de';
import { es } from './es';

const OURS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  en: {},
  de,
  es,
};

/** The app's own words, then the source's, then what the market changed. */
export async function translate(
  { configuration, data }: OpenMarket,
  wanted: string,
): Promise<Translation> {
  const language = wanted.split('-')[0]?.toLowerCase() ?? '';
  if (!Object.hasOwn(OURS, language)) {
    throw new HttpError(404, "We don't speak this language here");
  }
  const { market, texts } = configuration;
  const fromSource = await data
    .service<TextSource>('localization')
    ?.translation({ market, language })
    .catch(() => undefined);
  // The market's words are in its own language only.
  const isOwn = configuration.language.startsWith(language);
  return {
    language,
    texts: { ...fromSource?.texts, ...OURS[language], ...(isOwn && texts) },
  };
}
