import { Service, computed, inject, resource } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  BuildingBlocks,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { wordsOf } from './words-of';

/** One text of the app, and what this market says. */
export interface AppText {
  /** How it is written in the code. */
  readonly english: string;
  /** What people read when the market changes nothing. */
  readonly standard: string;
  /** Empty when the market changes nothing. */
  readonly own: string;
}

/** Something the market wrote, in another language. */
export interface TranslatedText {
  readonly original: string;
  readonly translation: string;
}

export interface LanguageState {
  readonly code: string;
  readonly name: string;
  readonly texts: readonly TranslatedText[];
  readonly missing: readonly string[];
}

type TextsByEnglish = Readonly<Record<string, string>>;

/** Every word of a market: those of the app, and those it wrote itself. */
@Service()
export class TextsStore {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly draft = inject(StudioDraft);
  private readonly blocks = inject(BuildingBlocks);

  /** What visitors read now, in every language the app speaks. */
  private readonly published = resource({
    params: () => this.market.configuration().market || undefined,
    loader: async ({ params }) => {
      const loading = this.blocks.languages.map(async ({ value }) => {
        const { texts } = await this.api.get<{ texts: TextsByEnglish }>(
          `markets/${params}/texts/${value}`,
        );
        return [value, texts] as const;
      });
      return new Map(await Promise.all(loading));
    },
  });

  readonly isReady = computed(() => this.published.hasValue());
  readonly error = this.published.error;

  readonly texts = computed((): readonly AppText[] => {
    const configuration = this.draft.configuration();
    if (!this.published.hasValue() || !configuration) return [];
    const languages = this.published.value();
    const { texts: own, language } = configuration;
    const standard = languages.get(language.slice(0, 2)) ?? {};
    // English texts are written in the code. Translations have them as names.
    const known = [...languages.values()].flatMap((all) => Object.keys(all));
    const mine = new Set(wordsOf(configuration));
    return [...new Set([...known, ...Object.keys(own)])]
      .filter((english) => !mine.has(english) || english in own)
      .map((english) => ({
        english,
        standard: standard[english] ?? english,
        own: own[english] ?? '',
      }));
  });

  /** How far the market's own words are in the languages it isn't written in. */
  readonly languages = computed((): readonly LanguageState[] => {
    const configuration = this.draft.configuration();
    if (!this.published.hasValue() || !configuration) return [];
    const published = this.published.value();
    const { language, translations = {} } = configuration;
    const words = wordsOf(configuration);
    return this.blocks.languages
      .filter(({ value }) => !language.startsWith(value))
      .map(({ value, label }) => {
        const known: TextsByEnglish = {
          ...published.get(value),
          ...translations[value],
        };
        // What the app says anyway, such as "Search", needs nobody.
        const texts = words.map((original) => ({
          original,
          translation: known[original] ?? '',
        }));
        const missing = texts.filter(({ translation }) => !translation);
        return {
          code: value,
          name: label,
          texts,
          missing: missing.map(({ original }) => original),
        };
      });
  });

  /** An empty text goes back to what the app says. */
  say(english: string, own: string): void {
    const texts = this.draft.configuration()?.texts;
    if (texts) this.draft.edit({ texts: replaced(texts, english, own) });
  }

  translate(language: string, original: string, translation: string): void {
    const configuration = this.draft.configuration();
    if (!configuration) return;
    const { translations = {} } = configuration;
    const known = translations[language] ?? {};
    this.draft.edit({
      translations: {
        ...translations,
        [language]: replaced(known, original, translation),
      },
    });
  }

  reload(): void {
    this.published.reload();
  }
}

function replaced(
  texts: TextsByEnglish,
  name: string,
  text: string,
): TextsByEnglish {
  const { [name]: before, ...others } = texts;
  const wanted = text.trim();
  if (wanted === (before ?? '')) return texts;
  return wanted ? { ...texts, [name]: wanted } : others;
}
