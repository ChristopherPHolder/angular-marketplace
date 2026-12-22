import {
  DOCUMENT,
  EnvironmentProviders,
  effect,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { TextSource } from '@marketplace/core/localization/contract';
import { Texts } from '@marketplace/core/localization/util';
import { Languages, TEXT_SOURCE } from './languages';

/**
 * @param source where translations come from; may call `inject()`
 */
export function provideLocalization(
  source: () => TextSource,
): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: TEXT_SOURCE, useFactory: source },
    // Screen readers and the browser's own translation go by this.
    provideEnvironmentInitializer(() => {
      const { documentElement } = inject(DOCUMENT);
      const texts = inject(Texts);
      effect(() => {
        documentElement.lang = texts.language();
      });
    }),
  ]);
}

/** For the market's route, after the market itself was loaded. */
export const restoreLanguage: CanActivateFn = () =>
  inject(Languages)
    .restore()
    .then(() => true);
