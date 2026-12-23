/** An entity as the areas ask about it: always the same object, and always with a list of statuses. */
import { map } from '../../map/libraries.mjs';
import { entityOf as described } from '../entities.mjs';

const known = new Map();

export function entityOf(name) {
  if (!known.has(name)) {
    const entity = described(name);
    known.set(name, {
      ...entity,
      // `store` is what a page calls the store of its domain.
      variable: entity.variable === 'store' ? 'shop' : entity.variable,
      statuses: entity.statuses ?? [],
    });
  }
  return known.get(name);
}

/** `wanted` if the plan gives the entity such a view, else its card, which all have. */
export function viewOf(name, wanted) {
  const { views = [] } = map.entities.find((one) => one.name === name);
  return [...map.entityViews, ...views].includes(wanted) ? wanted : 'card';
}
