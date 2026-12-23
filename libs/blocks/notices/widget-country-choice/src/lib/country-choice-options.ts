/**
 * A site for another country, by its code of two letters. Its name is written
 * the way people there write it.
 */
export interface CountrySite {
  readonly name: string;
  readonly code: string;
  readonly link: string;
  readonly note?: string;
}

/** What a market can choose about this widget. */
export interface CountryChoiceOptions {
  readonly title: string;
  readonly text: string;
  readonly countries: readonly CountrySite[];
  readonly suggests: boolean;
}

export const COUNTRY_CHOICE_DEFAULTS: CountryChoiceOptions = {
  title: 'Where should we deliver to?',
  text: 'Prices, languages and delivery differ from country to country.',
  countries: [
    {
      name: 'Ireland',
      code: 'IE',
      link: 'https://example.com/ie',
      note: 'English',
    },
    {
      name: 'Deutschland',
      code: 'DE',
      link: 'https://example.com/de',
      note: 'Deutsch',
    },
    {
      name: 'España',
      code: 'ES',
      link: 'https://example.com/es',
      note: 'Español',
    },
    {
      name: 'Portugal',
      code: 'PT',
      link: 'https://example.com/pt',
      note: 'Português',
    },
  ],
  suggests: true,
};

/** Fills the gaps. */
export function readCountryChoiceOptions(
  options: Partial<CountryChoiceOptions> = {},
): CountryChoiceOptions {
  return { ...COUNTRY_CHOICE_DEFAULTS, ...options };
}
