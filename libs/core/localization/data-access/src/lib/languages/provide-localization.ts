import {
  ApplicationRef,
  DOCUMENT,
  EnvironmentProviders,
  effect,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { TextSource } from '@marketplace/core/localization/contract';
import { Texts } from '@marketplace/core/localization/util';
import { LANGUAGES, Language, Languages, TEXT_SOURCE } from './languages';

/**
 * @param source where translations come from; may call `inject()`
 * @param languages what people can choose from
 */
export function provideLocalization(
  source: () => TextSource,
  languages: readonly Language[] = [],
): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: TEXT_SOURCE, useFactory: source },
    { provide: LANGUAGES, useValue: languages },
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

/**
 * For the pages of a market. The first one has its texts with it, so all others
 * can wait until it is there. The next page would show English without them.
 */
export const allTexts: CanActivateChildFn = async () => {
  const languages = inject(Languages);
  if (inject(Router).navigated) {
    await languages.complete();
  } else {
    void inject(ApplicationRef)
      .whenStable()
      .then(() => languages.complete());
  }
  return true;
};
