import type { IncomingMessage } from 'node:http';
import { Effect, PlatformError } from 'effect';
import {
  HttpRouter,
  HttpServerError,
  HttpServerRequest,
  HttpServerResponse,
  HttpStaticServer,
} from 'effect/http';
import { SESSION_COOKIE } from '@marketplace/server/session';

export interface PagesOptions {
  /** The folder with everything the browser downloads. */
  readonly files: string;
  /** Draws a page, or answers nothing when there is none. */
  readonly draw: (
    request: IncomingMessage | Request,
  ) => Promise<Response | null>;
}

/** Where an old address leads now. */
export type FindMoved = (
  url: string,
  host: string | undefined,
) => Effect.Effect<string | undefined>;

/**
 * With a part of their content in their name, so they never change. Vite's have
 * small letters too, but a folder of their own.
 */
const HASHED = /\/assets\/.+-[\w-]{8}\.\w+$|-[A-Z0-9]{8}\.\w+$/;

/** The files of the app, and a page for every address that nobody else wants. */
export const servePages = (
  { files, draw }: PagesOptions,
  findMoved: FindMoved = () => Effect.undefined,
) =>
  HttpRouter.use((router) =>
    Effect.gen(function* () {
      const file = yield* HttpStaticServer.make({
        root: files,
        // A folder such as `/media` is also the address of a page.
        index: undefined,
      });
      const answer = Effect.gen(function* () {
        const request = yield* HttpServerRequest.HttpServerRequest;
        const { method, url, headers, cookies, source } = request;
        if (method !== 'GET' && method !== 'HEAD') return NOTHING_HERE;
        const page = Effect.gen(function* () {
          const moved = yield* findMoved(url, headers['host']);
          if (moved) {
            return HttpServerResponse.redirect(moved, {
              status: 301,
              headers: { 'cache-control': 'public, max-age=3600' },
            });
          }
          const drawn = yield* Effect.tryPromise(() =>
            draw(source as IncomingMessage | Request),
          );
          const answer = drawn
            ? HttpServerResponse.fromWeb(drawn)
            : NOTHING_HERE;
          const isPersonal = cookies[SESSION_COOKIE] !== undefined;
          return withDefaults(
            answer,
            pageHeaders(isPersonal || answer.status >= 400),
          );
        });
        const smaller = smallerFileFor(url);
        const picked = smaller
          ? file.pipe(
              Effect.provideService(
                HttpServerRequest.HttpServerRequest,
                request.modify({ url: smaller }),
              ),
              Effect.catchIf(isNoFile, () => file),
            )
          : file;
        return yield* picked.pipe(
          Effect.map((found) =>
            withDefaults(found, { 'cache-control': cacheFor(url) }),
          ),
          Effect.catchIf(isNoFile, () => page),
          Effect.catchCause((cause) =>
            Effect.as(Effect.logError(`page ${url}`, cause), BROKEN),
          ),
        );
      });
      yield* router.add('*', '/*', answer);
    }),
  );

/** Pictures come in two sizes: `loft.avif`, and `loft-480.avif` next to it. */
const SMALLER = 480;
const SIZED_PICTURE = /^(\/[^?]+)\.avif\?w=(\d+)$/;

/** What a media host would do: `loft.avif?w=320` doesn't need the whole picture. */
const smallerFileFor = (url: string): string | undefined => {
  const [, name, width] = SIZED_PICTURE.exec(url) ?? [];
  return name && Number(width) <= SMALLER
    ? `${name}-${SMALLER}.avif`
    : undefined;
};

const NOTHING_HERE = HttpServerResponse.empty({ status: 404 });
const BROKEN = HttpServerResponse.empty({
  status: 500,
  headers: { 'cache-control': 'no-store' },
});

/** Also when no file could have such a name, or a folder of it is a file. */
const isNoFile = ({ reason }: HttpServerError.HttpServerError) =>
  reason._tag === 'RouteNotFound' ||
  (reason._tag === 'InternalError' &&
    reason.cause instanceof PlatformError.PlatformError &&
    NO_SUCH_NAME.test(String(reason.cause.reason.cause)));

const NO_SUCH_NAME = /\b(ENAMETOOLONG|ENOTDIR)\b/;

const cacheFor = (url: string) =>
  HASHED.test(url.split('?', 1)[0])
    ? 'public, max-age=31536000, immutable'
    : 'public, max-age=3600';

/** What an answer says about itself counts more. */
const withDefaults = (
  response: HttpServerResponse.HttpServerResponse,
  headers: Readonly<Record<string, string>>,
) =>
  HttpServerResponse.setHeaders(response, { ...headers, ...response.headers });

/**
 * A page is the same for every visitor and every device, so a proxy may keep it
 * for a minute. Who is signed in and which language somebody chose are cookies.
 * What went wrong for one of them may work for the next.
 */
const pageHeaders = (isForOne: boolean) => ({
  'cache-control': isForOne
    ? 'private, no-store'
    : 'public, max-age=0, s-maxage=60, stale-while-revalidate=600',
  vary: 'Cookie',
});
