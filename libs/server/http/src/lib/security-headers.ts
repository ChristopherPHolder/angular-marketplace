import { Effect } from 'effect';
import { HttpRouter, HttpServerResponse } from 'effect/http';
import { isSecure } from './cookies';

const HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(self), microphone=(self), geolocation=(self)',
  // No rule for scripts yet: Angular writes some into the page itself.
  'Content-Security-Policy':
    "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
};

/** For every answer: pages, files and data. */
export const securityHeaders = HttpRouter.middleware(
  (answer) =>
    Effect.gen(function* () {
      const response = yield* answer;
      return HttpServerResponse.setHeaders(response, {
        ...HEADERS,
        // Once somebody came over https, the browser shouldn't try without again.
        ...((yield* isSecure) && {
          'Strict-Transport-Security': 'max-age=31536000',
        }),
        // Whoever answers may be stricter, such as about a file somebody sent.
        ...response.headers,
      });
    }),
  { global: true },
);
