import { DOCUMENT, REQUEST, TransferState, makeStateKey } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import {
  TextSource,
  Translation,
} from '@marketplace/core/localization/contract';
import { Texts } from '@marketplace/core/localization/util';
import { Languages } from './languages';
import { provideLocalization } from './provide-localization';

describe(Languages, () => {
  afterEach(() => {
    document.cookie = 'language=; path=/; max-age=0';
  });

  it('shows the texts of the new language', async () => {
    const { languages, texts } = createLanguages();

    await languages.use('de');

    expect(languages.current()).toBe('de');
    expect(texts.text('Add to bag')).toBe('In den Warenkorb');
    await expect.poll(() => document.documentElement.lang).toBe('de');
  });

  it('keeps the current language when the texts are missing', async () => {
    const { languages, texts } = createLanguages();

    await expect(languages.use('fr')).rejects.toThrow('No texts in fr');

    expect(languages.current()).toBe('en');
    expect(languages.next()).toBeUndefined();
    expect(texts.text('Add to bag')).toBe('Add to bag');
  });

  it('ends in the language that was chosen last', async () => {
    const { languages } = createLanguages();

    await Promise.all([languages.use('de'), languages.use('es')]);

    expect(languages.current()).toBe('es');
  });

  it('draws the first page on the server in the language of the last visit', async () => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: REQUEST,
          useValue: new Request('https://shop.example/sneakers', {
            headers: { cookie: 'theme=dark; language=es' },
          }),
        },
      ],
    });
    const { languages, texts } = createLanguages();

    await languages.restore();

    expect(texts.text('Add to bag')).toBe('Añadir a la cesta');
  });

  it('loads the texts that the server left out of the page', async () => {
    const sentAlong = new TransferState();
    sentAlong.set(makeStateKey<boolean>('sent-some-texts'), true);
    TestBed.configureTestingModule({
      providers: [{ provide: TransferState, useValue: sentAlong }],
    });
    const { languages, texts } = createLanguages();
    TestBed.inject(MarketStore).use(
      mergeConfiguration({
        market: 'sneakers',
        language: 'de',
        texts: { Bag: 'Mein Korb' },
      }),
    );
    expect(texts.text('Bag')).toBe('Mein Korb');
    expect(texts.text('Add to bag')).toBe('Add to bag');

    await languages.complete();

    expect(texts.text('Bag')).toBe('Mein Korb');
    expect(texts.text('Add to bag')).toBe('In den Warenkorb');
  });

  it('knows what there is to choose, and that Swiss German is German', () => {
    const { languages } = createLanguages();
    TestBed.inject(MarketStore).use(
      mergeConfiguration({ market: 'sneakers', language: 'de-CH' }),
    );

    expect(
      languages.all.filter(({ code }) => languages.isCurrent(code)),
    ).toEqual([{ code: 'de', name: 'Deutsch' }]);
  });

  it('remembers the choice for this market only', async () => {
    const cookies: string[] = [];
    TestBed.configureTestingModule({
      providers: [{ provide: DOCUMENT, useValue: documentWith(cookies) }],
    });

    await createLanguages().languages.use('de');

    expect(cookies).toEqual([
      'language=de; path=/sneakers; max-age=31536000; samesite=lax',
    ]);
  });

  function createLanguages() {
    TestBed.configureTestingModule({
      providers: [
        provideLocalization(
          () => new TextSourceFake(),
          [
            { code: 'en', name: 'English' },
            { code: 'de', name: 'Deutsch' },
          ],
        ),
      ],
    });
    TestBed.inject(MarketStore).use(mergeConfiguration({ market: 'sneakers' }));
    return {
      languages: TestBed.inject(Languages),
      texts: TestBed.inject(Texts),
    };
  }

  /** jsdom hides cookies that belong to another path. */
  function documentWith(cookies: string[]): Document {
    return Object.defineProperty(
      document.implementation.createHTMLDocument(),
      'cookie',
      {
        get: () => cookies.join('; '),
        set: (cookie: string) => cookies.push(cookie),
      },
    );
  }
});

class TextSourceFake implements TextSource {
  private readonly texts: Readonly<Record<string, string>> = {
    de: 'In den Warenkorb',
    es: 'Añadir a la cesta',
  };

  async translation({ language }: { language: string }): Promise<Translation> {
    const text = this.texts[language];
    if (!text) throw new Error(`No texts in ${language}`);
    return { language, texts: { 'Add to bag': text } };
  }
}
