/** `<area>/<domain>/widget-<widget>`: what `widgets/<area>.mjs` says about it, put together. */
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

export function widgetFiles({ plan, path, prefix, area, domain, name }) {
  const [, domainName] = domain.split('/');
  const make = AREAS[area]?.[`${domainName}/${name}`];
  if (!make) return undefined;
  const inPlan = map.areas.find((one) => one.name === area);
  const planned = inPlan.domains.find((one) => one.name === domainName);
  const widget = planned.widgets.find((one) => slug(one) === name);
  const at = {
    plan,
    path,
    prefix,
    area,
    domain,
    widget,
    name: pascal(name),
    designs: designsOf(inPlan, planned, widget),
  };
  return widgetLibrary(at, make(at));
}
