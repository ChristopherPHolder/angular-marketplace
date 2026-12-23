/** `<area>/<domain>/widget-<widget>`: what `widgets/<area>.mjs` says about it, put together. */
import { readdirSync } from 'node:fs';
import { pascal, slug } from '../names.mjs';
import { designsOf, map } from '../../map/libraries.mjs';
import { widgetLibrary } from './widget.mjs';
import { BLOCKS } from './widgets/blocks.mjs';
import { DISCOVERY } from './widgets/discovery.mjs';
import { INSIGHTS } from './widgets/insights.mjs';
import { LISTING } from './widgets/listing.mjs';
import { ORDERS } from './widgets/orders.mjs';
import { PURCHASE } from './widgets/purchase.mjs';
import { SEARCH } from './widgets/search.mjs';
import { SELLING } from './widgets/selling.mjs';

/** By area, then by `<domain>/<widget>`: a function that says how it looks and works. */
const AREAS = {
  discovery: DISCOVERY,
  listing: LISTING,
  search: SEARCH,
  purchase: PURCHASE,
  orders: ORDERS,
  selling: SELLING,
  insights: INSIGHTS,
  blocks: BLOCKS,
};

/** Further areas, one file each: `widgets/more/<area>.mjs` with `export default { … }`. */
const more = new URL('./widgets/more/', import.meta.url);
for (const file of readdirSync(more).filter((one) => one.endsWith('.mjs'))) {
  const area = file.slice(0, -'.mjs'.length);
  const { default: described } = await import(new URL(file, more));
  AREAS[area] = { ...AREAS[area], ...described };
}

export function widgetFiles({ plan, path, prefix, area, domain, name }) {
  const [, domainName] = domain.split('/');
  const make = AREAS[area]?.[`${domainName}/${name}`];
  if (!make) return undefined;
  const at = { plan, path, prefix, ...placeOf(area, domainName, name) };
  return widgetLibrary(at, make(at));
}

function placeOf(area, domainName, name) {
  const inPlan = map.areas.find((one) => one.name === area);
  const planned = inPlan.domains.find((one) => one.name === domainName);
  const widget = planned.widgets.find((one) => slug(one) === name);
  return {
    area,
    domain: `${area}/${domainName}`,
    widget,
    name: pascal(name),
    designs: designsOf(inPlan, planned, widget),
  };
}

/**
 * A widget that is only another one with options of its own: `{ like, options }`.
 * Nothing when it does something no other widget can do.
 */
export function presetOf(area, domainName, widget) {
  const name = slug(widget);
  const make = AREAS[area]?.[`${domainName}/${name}`];
  return make?.preset?.(placeOf(area, domainName, name));
}
