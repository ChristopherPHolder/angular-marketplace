import { Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import {
  TextSource,
  Translation,
  TranslationRequest,
} from '@marketplace/core/localization/contract';

/** The languages of the demo markets, in their own words. */
export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'es', name: 'Español' },
] as const;

@Service()
export class ApiTextSource implements TextSource {
  private readonly api = inject(ApiClient);

  translation({ market, language }: TranslationRequest): Promise<Translation> {
    return this.api.get(`markets/${market}/texts/${language}`);
  }
}
