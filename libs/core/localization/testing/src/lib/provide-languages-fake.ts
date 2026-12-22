import { EnvironmentProviders } from '@angular/core';
import { provideLocalization } from '@marketplace/core/localization/data-access';

/** English and German, and texts of its own only in German. */
export function provideLanguagesFake(
  german: Readonly<Record<string, string>> = {},
): EnvironmentProviders {
  return provideLocalization(
    () => ({
      translation: async ({ language }) => ({
        language,
        texts: language === 'de' ? german : {},
      }),
    }),
    [
      { code: 'en', name: 'English' },
      { code: 'de', name: 'Deutsch' },
    ],
  );
}
