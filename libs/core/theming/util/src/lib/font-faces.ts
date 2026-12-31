import { FontStandIn, MarketFont } from '@marketplace/core/configuration/util';

const FAMILY = /^[\w -]+$/;
/** Only from the server the page came from, so nobody else learns who reads it. */
const FILE = /^\/(?!\/)[\w./-]+\.woff2$/;
const WEIGHTS = /^\d{3,4}( \d{3,4})?$/;

/** Fonts every device has one of, and that are about as wide as each other. */
const REGULAR = 'local("Arial"),local("Liberation Sans"),local("Roboto")';
const BOLD =
  'local("Arial Bold"),local("Liberation Sans Bold"),local("Roboto Bold")';

/** The fonts a market brings that can be trusted. What could be anything else is left out. */
function trusted(fonts: readonly MarketFont[]): readonly MarketFont[] {
  return fonts.filter(
    ({ family, file, weights = '400' }) =>
      FAMILY.test(family) && FILE.test(file) && WEIGHTS.test(weights),
  );
}

/** What `fonts.scss` of the app has for every market. */
const FOR_ALL: MarketFont = {
  family: 'Archivo',
  file: '/fonts/archivo.woff2',
};

/**
 * Loads the letters a market brings, and what stands in for them. Letters that
 * aren't there for the first drawing are for the next page that is opened: a
 * change while somebody reads would break the lines in other places.
 */
export function fontFaces(fonts: readonly MarketFont[] = []): string {
  return trusted(fonts)
    .map(
      ({ family, file, weights = '400', standIn }) =>
        `@font-face{font-family:"${family}";src:url("${file}") format("woff2");font-weight:${weights};font-display:optional}` +
        (standIn ? standInFaces(family, standIn) : ''),
    )
    .join('');
}

/**
 * The files a page should ask for before it knows it needs them: those the
 * theme names. Without it they would come too late for the first drawing.
 */
export function fontsToPreload(
  fonts: readonly MarketFont[] = [],
  theme: Readonly<Record<string, string>> = {},
): readonly string[] {
  const named = Object.entries(theme)
    .filter(([name]) => name.startsWith('font-'))
    .map(([, value]) => value);
  return trusted([FOR_ALL, ...fonts])
    .filter(({ family }) => named.some((value) => value.includes(family)))
    .map(({ file }) => file);
}

/** A font of the device, drawn as wide and as high as the one that is coming. */
function standInFaces(family: string, standIn: FontStandIn): string {
  const { size, boldSize = size, ascent, descent } = standIn;
  if (![size, boldSize, ascent ?? 0, descent ?? 0].every(isPercent)) return '';
  const face = (weights: string, source: string, adjust: number) => {
    const reach = (name: string, share?: number) =>
      share === undefined ? '' : `;${name}-override:${percent(share / adjust)}`;
    return `@font-face{font-family:"${family} Stand-in";src:${source};font-weight:${weights};size-adjust:${percent(adjust / 100)}${reach('ascent', ascent)}${reach('descent', descent)};line-gap-override:0%}`;
  };
  return face('100 599', REGULAR, size) + face('600 900', BOLD, boldSize);
}

const isPercent = (value: number) =>
  Number.isFinite(value) && value >= 0 && value <= 200;

const percent = (share: number) => `${Number((share * 100).toFixed(1))}%`;
