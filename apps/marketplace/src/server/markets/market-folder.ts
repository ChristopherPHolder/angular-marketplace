import { Effect, FileSystem, Path, Schema } from 'effect';
import {
  HttpRouter,
  HttpServerRequest,
  HttpServerRespondable,
  HttpServerResponse,
  HttpStaticServer,
} from 'effect/http';
import { Markets } from '@marketplace/server/open-market';
import { CopiedAddresses, OldAddresses } from '../old-addresses';
import type { FindMoved } from '../pages';
import { WrongMarket } from './wrong-market';

/** The markets in this folder that have this file or folder of their own. */
const having = Effect.fnUntraced(function* (
  what: string,
  folder: string | undefined,
) {
  if (!folder) return [];
  const files = yield* FileSystem.FileSystem;
  const { join } = yield* Path.Path;
  if (!(yield* files.exists(folder))) return [];
  // Next to the folder `boats` lies `boats.json`, and nothing can be in there.
  const all = (yield* files.readDirectory(folder))
    .filter((name) => !name.endsWith('.json'))
    .map((market) => ({ market, file: join(folder, market, what) }));
  return yield* Effect.filter(all, ({ file }) => files.exists(file));
});

/** Pictures and the like, from `boats/files` at `/market-files/boats/`. */
export const marketFiles = (folder?: string) =>
  HttpRouter.use(
    Effect.fnUntraced(function* (router) {
      for (const { market, file: root } of yield* having('files', folder)) {
        const file = yield* HttpStaticServer.make({
          root,
          index: undefined,
          cacheControl: 'public, max-age=86400',
        });
        // The layer of Effect only knows GET, and HEAD would get a page then.
        yield* router.prefixed(`/market-files/${market}`).add(
          '*',
          '/*',
          Effect.gen(function* () {
            const { method } = yield* HttpServerRequest.HttpServerRequest;
            return method === 'GET' || method === 'HEAD'
              ? yield* file
              : HttpServerResponse.empty({ status: 404 });
          }).pipe(Effect.catch(HttpServerRespondable.toResponse)),
        );
      }
    }),
  );

const place = Schema.Struct({ from: Schema.String, to: Schema.String });
const readAddresses = Schema.decodeUnknownEffect(
  Schema.fromJsonString(Schema.Array(place)),
);

/**
 * Where the site it was copied from had things: `boats/addresses.json`. Apart
 * from the configuration, which every browser gets.
 */
const copiedAddresses = Effect.fnUntraced(function* (folder?: string) {
  const files = yield* FileSystem.FileSystem;
  const all = yield* Effect.forEach(
    yield* having('addresses.json', folder),
    ({ market, file }) =>
      files.readFileString(file).pipe(
        Effect.flatMap(readAddresses),
        Effect.mapError(
          ({ message }) => new WrongMarket({ message: `${file}: ${message}` }),
        ),
        Effect.map((addresses) => [market, addresses] as const),
      ),
  );
  return new Map(all) satisfies CopiedAddresses;
});

/** Knows where the old addresses of every open market lead now. */
export const findMovedIn = Effect.fnUntraced(function* (folder?: string) {
  const markets = yield* Markets;
  const old = new OldAddresses(yield* copiedAddresses(folder));
  const find: FindMoved = Effect.fnUntraced(function* (url, host) {
    const all = yield* Effect.forEach(
      yield* markets.all,
      ({ configuration }) => configuration,
    );
    return old.find(all, url, host);
  });
  return find;
});
