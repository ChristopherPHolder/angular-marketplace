import { Duration, Effect } from 'effect';
import { HttpEffect, HttpServerRequest, HttpServerResponse } from 'effect/http';

export interface CookieOptions {
  /** Whether scripts can't see it. They can't, unless somebody says so. */
  readonly httpOnly?: boolean;
  /** `lax`, where a link on another site should still find somebody signed in. */
  readonly sameSite?: 'strict' | 'lax';
  readonly maxAge?: Duration.Input;
}

/** Whether somebody came over https, also when a proxy in front of us says so. */
export const isSecure = Effect.map(
  HttpServerRequest.HttpServerRequest,
  ({ protocol }) => protocol === 'https',
);

/** Never sent along with a write from another site, and only over https once it came that way. */
export const setCookie = (
  name: string,
  value: string,
  { httpOnly = true, sameSite = 'strict', maxAge }: CookieOptions = {},
) =>
  Effect.flatMap(isSecure, (secure) =>
    HttpEffect.appendPreResponseHandler((_request, response) =>
      Effect.succeed(
        HttpServerResponse.setCookieUnsafe(response, name, value, {
          httpOnly,
          sameSite,
          secure,
          path: '/',
          ...(maxAge !== undefined && { maxAge }),
        }),
      ),
    ),
  );

/** The browser only forgets one that it was given in the same way. */
export const clearCookie = (
  name: string,
  { httpOnly = true, sameSite = 'strict' }: Omit<CookieOptions, 'maxAge'> = {},
) =>
  Effect.flatMap(isSecure, (secure) =>
    HttpEffect.appendPreResponseHandler((_request, response) =>
      Effect.succeed(
        HttpServerResponse.expireCookieUnsafe(response, name, {
          httpOnly,
          sameSite,
          secure,
          path: '/',
        }),
      ),
    ),
  );
