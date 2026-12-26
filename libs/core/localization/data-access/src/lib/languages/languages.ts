import {
  DOCUMENT,
  InjectionToken,
  REQUEST,
  Service,
  TransferState,
  computed,
  inject,
  makeStateKey,
  signal,
} from '@angular/core';
import { MarketStore, SentTexts } from '@marketplace/core/configuration/util';
import {
  TextSource,
  Translation,
} from '@marketplace/core/localization/contract';
import { Texts } from '@marketplace/core/localization/util';

/** What people can choose. Named in its own words, so everybody finds theirs. */
export interface Language {
  /** Such as `de`. */
  readonly code: string;
  readonly name: string;
}

export const LANGUAGES = new InjectionToken<readonly Language[]>('Languages', {
  factory: () => [],
});

export const TEXT_SOURCE = new InjectionToken<TextSource>('TextSource');

const COOKIE = 'language';
const A_YEAR = 60 * 60 * 24 * 365;

/** Switches the market to another language, and remembers it for the next visit. */
@Service()
export class Languages {
  private readonly market = inject(MarketStore);
  private readonly source = inject(TEXT_SOURCE);
  private readonly document = inject(DOCUMENT);
  private readonly request = inject(REQUEST, { optional: true });
  private readonly transferState = inject(TransferState);
  private readonly sent = inject(SentTexts);
  private readonly texts = inject(Texts);
  private completing?: Promise<void>;
  private readonly loaded = new Map<string, Promise<Translation>>();
  private readonly wanted = signal<string | undefined>(undefined);

  /** Every language there are texts in. */
  readonly all = inject(LANGUAGES);
  readonly current = computed(() => this.market.configuration().language);
  /** Being loaded, while everything still shows the current one. */
  readonly next = this.wanted.asReadonly();

  /** A market in `de-CH` speaks German too. */
  isCurrent(code: string): boolean {
    return this.current().split('-')[0] === code;
  }

  /** Rejects when the texts can't be loaded, and leaves everything as it was. */
  async use(language: string): Promise<void> {
    if (await this.show(language)) this.remember(language);
  }

  /**
   * Shows what the visitor chose earlier. The choice is in a cookie, so the
   * server draws the page in that language too.
   */
  async restore(): Promise<void> {
    const chosen = this.remembered();
    const { identity } = this.market.configuration();
    if (!chosen || chosen === this.current()) return;
    // They chose it in another market of the same app.
    if (identity?.languages && !identity.languages.includes(chosen)) return;
    // The market's own language is a fine second choice.
    await this.show(chosen).catch(() => undefined);
  }

  /**
   * Loads what the server left out of the first page. Without it, what isn't
   * there is in English, so a failure is worth another try with the next page.
   */
  complete(): Promise<void> {
    if (!this.sent.areSome) return Promise.resolve();
    const { market, language } = this.market.configuration();
    return (this.completing ??= this.source
      .translation({ market, language })
      .then(({ texts }) => this.texts.add(market, language, texts))
      .catch(() => {
        this.completing = undefined;
      }));
  }

  private async show(language: string): Promise<boolean> {
    const { market } = this.market.configuration();
    this.wanted.set(language);
    try {
      const { language: found, texts } = await this.load(market, language);
      const configuration = this.market.configuration();
      const isOutdated =
        this.wanted() !== language || configuration.market !== market;
      if (isOutdated) return false;
      this.market.use({ ...configuration, language: found, texts });
      return true;
    } finally {
      if (this.wanted() === language) this.wanted.set(undefined);
    }
  }

  private load(market: string, language: string): Promise<Translation> {
    const key = `texts:${market}:${language}`;
    const known = this.loaded.get(key);
    if (known) return known;

    const state = makeStateKey<Translation | undefined>(key);
    const sent = this.transferState.get(state, undefined);
    const loading = sent
      ? Promise.resolve(sent)
      : this.source.translation({ market, language });
    this.loaded.set(key, loading);
    loading.then(
      (translation) => {
        if (!this.request) return;
        this.transferState.onSerialize(state, () => ({
          ...translation,
          texts: this.sent.onlyUsed(translation.texts),
        }));
      },
      () => this.loaded.delete(key),
    );
    return loading;
  }

  private remembered(): string | undefined {
    const cookies = this.request
      ? (this.request.headers.get('cookie') ?? '')
      : this.document.cookie;
    const value = cookies
      .split('; ')
      .find((cookie) => cookie.startsWith(`${COOKIE}=`))
      ?.slice(COOKIE.length + 1);
    // It ends up in an address, and anyone can write anything in a cookie.
    return value && /^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i.test(value)
      ? value
      : undefined;
  }

  private remember(language: string): void {
    const { market } = this.market.configuration();
    this.document.cookie = `${COOKIE}=${language}; path=/${market}; max-age=${A_YEAR}; samesite=lax`;
  }
}
