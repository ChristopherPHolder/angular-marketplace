import { MarketFont } from '@marketplace/core/configuration/util';

const FAMILY = /^[\w -]+$/;
/** Only from the server the page came from, so nobody else learns who reads it. */
const FILE = /^\/(?!\/)[\w./-]+\.woff2$/;
const WEIGHTS = /^\d{3,4}( \d{3,4})?$/;

/** Loads the letters a market brings. What could be anything else is left out. */
export function fontFaces(fonts: readonly MarketFont[] = []): string {
  return fonts
    .filter(
      ({ family, file, weights = '400' }) =>
        FAMILY.test(family) && FILE.test(file) && WEIGHTS.test(weights),
    )
    .map(
      ({ family, file, weights = '400' }) =>
        `@font-face{font-family:"${family}";src:url("${file}") format("woff2");font-weight:${weights};font-display:swap}`,
    )
    .join('');
}
