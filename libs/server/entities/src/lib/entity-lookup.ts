import { Array, Cache, Effect, Exit, Request, RequestResolver } from 'effect';
import { Item } from '@marketplace/server/http';
import { MarketData } from '@marketplace/server/open-market';
import { Lookup } from './entity-access';

/** An order and a listing can both be `demo:1`. */
class Wanted extends Request.Class<
  { readonly kind: string; readonly id: string },
  Item | undefined
> {}

/**
 * Finds what others are about. It asks once for everything wanted at the same
 * time, such as the sellers of a whole list, and remembers it for one request.
 */
export const makeLookup = (data: MarketData): Effect.Effect<Lookup> =>
  RequestResolver.makeGrouped<Wanted, string>({
    key: ({ request }) => request.kind,
    resolver: (entries, kind) =>
      Effect.map(
        data.find(
          kind,
          Array.map(entries, ({ request }) => request.id),
        ),
        (items) => {
          const byId = new Map(items.map((item) => [item.id, item]));
          for (const entry of entries) {
            entry.completeUnsafe(Exit.succeed(byId.get(entry.request.id)));
          }
        },
      ),
  }).pipe(
    RequestResolver.asCache({ capacity: Number.POSITIVE_INFINITY }),
    Effect.map(
      (known): Lookup =>
        (kind, id) =>
          Cache.get(known, new Wanted({ kind, id })),
    ),
  );
