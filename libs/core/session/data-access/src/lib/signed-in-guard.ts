import { inject } from '@angular/core';
import { GuardResult, Router, UrlTree } from '@angular/router';
import { Session } from '@marketplace/core/session/util';

/**
 * Sends visitors to the sign-in page of the market they are in, and back afterwards.
 * Prefer `canMatch`, which also keeps the code from being downloaded.
 */
export const signedInGuard = (): GuardResult =>
  inject(Session).isSignedIn() || redirectToSignIn();

/** For guards: where a visitor goes instead of the page that is being opened. */
export function redirectToSignIn(): UrlTree {
  const router = inject(Router);
  const wanted =
    router.currentNavigation()?.extractedUrl ?? router.parseUrl(router.url);
  const market = wanted.root.children['primary']?.segments[0]?.path;
  return router.createUrlTree(['/', ...(market ? [market] : []), 'sign-in'], {
    queryParams: { returnTo: router.serializeUrl(wanted) },
  });
}
