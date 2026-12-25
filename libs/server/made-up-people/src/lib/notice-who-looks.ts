import { Effect } from 'effect';
import { HttpRouter, HttpServerRequest } from 'effect/http';

const ONE_LISTING = /\/api\/markets\/([^/?]+)\/listings\/([^/?]+)(?:\?|$)/;

/** Whoever opens a listing asks for it. That it was somebody is all this notices. */
export const noticeWhoLooks = (
  seen: (market: string, listingId: string) => Effect.Effect<void>,
) =>
  HttpRouter.middleware(
    (answer) =>
      Effect.tap(answer, ({ status }) =>
        Effect.flatMap(
          HttpServerRequest.HttpServerRequest,
          ({ method, url }) => {
            if (method !== 'GET' || status !== 200) return Effect.void;
            const [, market, listingId] = ONE_LISTING.exec(url) ?? [];
            // It was found, so there is nothing wrong with how it is written.
            return listingId
              ? seen(market, decodeURIComponent(listingId))
              : Effect.void;
          },
        ),
      ),
    { global: true },
  );
