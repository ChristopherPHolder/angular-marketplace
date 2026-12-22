/** What sellers are asked about in each kind of trade. */
import { attributesOfKit } from './kits/kit.mjs';
import { CONTENT } from './kits/index.mjs';
import { LISTING } from './widgets/listing.mjs';

/** Every kind of product somebody described, such as `wine`. */
export const KITS = Object.keys(CONTENT);

/**
 * Every attribute a listing may carry, with an example of each.
 *
 * @param domain of a kit, such as `wine`, or `listing` for what the widgets
 *   of every listing show, whatever is for sale
 */
export function kitAttributes(domain) {
  if (domain === 'listing')
    return attributesOfKit({ facts: [], widgets: LISTING });
  const kit = CONTENT[domain];
  if (!kit) throw new Error(`Nobody has described the kit "${domain}" yet`);
  return attributesOfKit(kit);
}
