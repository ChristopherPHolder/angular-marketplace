/** An entity as the areas ask about it: always the same object, and always with a list of statuses. */
import { entityOf as described } from '../entities.mjs';

const known = new Map();

export function entityOf(name) {
  if (!known.has(name)) {
    const entity = described(name);
    known.set(name, {
      ...entity,
      statuses: entity.statuses ?? [],
      // Pages and stores call their own store `store`.
      ...(name === 'store' ? { variable: 'branch' } : {}),
    });
  }
  return known.get(name);
}
