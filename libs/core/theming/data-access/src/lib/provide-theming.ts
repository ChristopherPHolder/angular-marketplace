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
import {
  fontFaces,
  fontsToPreload,
  readTheme,
  toCss,
} from '@marketplace/core/theming/util';
import { OwnReading } from './own-reading';

/** The server's stylesheet and the browser's are the same element. */
const ID = 'market-theme';
const PRELOADS = 'data-market-font';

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
      const document = inject(DOCUMENT);
      const reading = computed(() => readTheme(market.configuration().theme));
      let isKnown = false;
      effect(() => {
        const { theme, rejected } = reading();
        if (rejected.length && isDevMode()) {
          console.warn(`The theme can't use: ${rejected.join(', ')}`);
        }
        const fonts = market.configuration().identity?.fonts;
        const css = fontFaces(fonts) + toCss(theme);
        // Until the market is there, the look the server sent stays.
        isKnown ||= css !== '';
        if (!isKnown) return;
        if (element.textContent !== css) element.textContent = css;
        preload(document, element, fontsToPreload(fonts, theme));
      });
    }),
  ]);
}

/**
 * Asks for the fonts of the theme with the page, not after its first drawing.
 * Before the stylesheet, where the browser reads them first.
 */
function preload(
  document: Document,
  stylesheet: Element,
  files: readonly string[],
): void {
  const links = [...document.head.querySelectorAll(`link[${PRELOADS}]`)];
  const wanted = new Set(files);
  for (const link of links) {
    if (!wanted.delete(link.getAttribute('href') ?? '')) link.remove();
  }
  for (const file of wanted) {
    const link = document.createElement('link');
    link.setAttribute(PRELOADS, '');
    link.setAttribute('rel', 'preload');
    link.setAttribute('as', 'font');
    link.setAttribute('type', 'font/woff2');
    // A font is always asked for without the visitor's name, also from here.
    link.setAttribute('crossorigin', '');
    link.setAttribute('href', file);
    document.head.insertBefore(link, stylesheet);
  }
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
