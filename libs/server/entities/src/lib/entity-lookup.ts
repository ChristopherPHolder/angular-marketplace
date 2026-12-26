import { Cache, Effect } from 'effect';
import { MarketData } from '@marketplace/server/open-market';
import { Lookup } from './entity-access';

/** Remembers during one request: a list often asks for the same listing. */
export const makeLookup = (data: MarketData): Effect.Effect<Lookup> =>
  Effect.map(
    Cache.make({
      capacity: Number.POSITIVE_INFINITY,
      // An order and a listing can both be `demo:1`.
      lookup: (key: string) => {
        const [kind, id] = split(key);
        return Effect.map(data.find(kind, [id]), ([one]) => one);
      },
    }),
    (known) => (kind, id) => Cache.get(known, `${kind} ${id}`),
  );

const split = (key: string) => {
  const space = key.indexOf(' ');
  return [key.slice(0, space), key.slice(space + 1)] as const;
};
