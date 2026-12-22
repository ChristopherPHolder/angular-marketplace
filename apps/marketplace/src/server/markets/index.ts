import { encoreRow } from './encore-row';
import { MarketDefinition } from './market-definition';
import { meridianVale } from './meridian-vale';
import { secondSitting } from './second-sitting';
import { solestead } from './solestead';
import { wohnhafen } from './wohnhafen';

/** The demo markets, in the order the start page shows them. */
export const markets: readonly MarketDefinition[] = [
  solestead,
  wohnhafen,
  secondSitting,
  encoreRow,
  meridianVale,
];
