import {
  ApplicationRef,
  DOCUMENT,
  DestroyRef,
  EnvironmentProviders,
  PLATFORM_ID,
  REQUEST,
  TransferState,
  inject,
  makeEnvironmentProviders,
  makeStateKey,
  provideEnvironmentInitializer,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Screen } from '@marketplace/core/configuration/util';
import {
  PHONE_MAX_WIDTH,
  ScreenSize,
  guessScreen,
} from '@marketplace/core/layout/util';
import { PageLoader } from '../page-loader/page-loader';

const GUESS = makeStateKey<Screen | undefined>('screen');

/**
 * Keeps `ScreenSize` up to date. The server guesses, the browser starts with
 * the same guess so both draw the same page, and corrects it after that.
 */
export function provideScreenSize(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(() =>
      isPlatformBrowser(inject(PLATFORM_ID)) ? followWindow() : guess(),
    ),
  ]);
}

function guess(): void {
  const request = inject(REQUEST, { optional: true });
  const screen = guessScreen((name) => request?.headers.get(name) ?? null);
  inject(ScreenSize).use(screen);
  inject(TransferState).set(GUESS, screen);
}

function followWindow(): void {
  const guessed = inject(TransferState).get(GUESS, undefined);
  const size = inject(ScreenSize);
  const loader = inject(PageLoader);
  const app = inject(ApplicationRef);
  const window = inject(DOCUMENT).defaultView;
  const phone =
    typeof window?.matchMedia === 'function'
      ? window.matchMedia(`(max-width: ${PHONE_MAX_WIDTH}px)`)
      : undefined;
  const actual = (): Screen => (phone?.matches ? 'phone' : 'desktop');

  size.use(guessed ?? actual());
  if (!phone) return;

  let isDone = false;
  const follow = () => {
    const screen = actual();
    void loader.switchTo(screen, () => !isDone && screen === actual());
  };
  inject(DestroyRef).onDestroy(() => {
    isDone = true;
    phone.removeEventListener('change', follow);
  });
  // The first time the app has nothing left to do, the browser has taken over
  // what the server drew. Changing it earlier would throw that away.
  void app.whenStable().then(() => {
    if (isDone) return;
    phone.addEventListener('change', follow);
    if (actual() !== size.screen()) follow();
  });
}
