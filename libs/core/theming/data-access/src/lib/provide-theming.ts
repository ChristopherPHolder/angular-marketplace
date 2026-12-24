import {
  CSP_NONCE,
  DOCUMENT,
  EnvironmentProviders,
  computed,
  effect,
  inject,
  isDevMode,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { fontFaces, readTheme, toCss } from '@marketplace/core/theming/util';
import { OwnReading } from './own-reading';

/** The server's stylesheet and the browser's are the same element. */
const ID = 'market-theme';

/**
 * Gives the page the look of the current market, on the server and in the browser.
 *
 * A stylesheet instead of a `style` on the document: only that can make an
 * exception for people who asked for less movement, and carry the nonce of a
 * content security policy.
 */
export function provideTheming(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(() => {
      inject(OwnReading);
      const market = inject(MarketStore);
      const element = findOrCreateStylesheet();
      const reading = computed(() => readTheme(market.configuration().theme));
      effect(() => {
        const { theme, rejected } = reading();
        const css =
          fontFaces(market.configuration().identity?.fonts) + toCss(theme);
        if (element.textContent !== css) element.textContent = css;
        if (rejected.length && isDevMode()) {
          console.warn(`The theme can't use: ${rejected.join(', ')}`);
        }
      });
    }),
  ]);
}

function findOrCreateStylesheet(): Element {
  const document = inject(DOCUMENT);
  const existing = document.getElementById(ID);
  if (existing) return existing;
  const element = document.createElement('style');
  element.id = ID;
  const nonce = inject(CSP_NONCE, { optional: true });
  if (nonce) element.setAttribute('nonce', nonce);
  // Not `append()`: the server's document doesn't have it.
  document.head.appendChild(element);
  return element;
}
