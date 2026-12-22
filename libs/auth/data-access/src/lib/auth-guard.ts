import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from './auth-store';

/** Sends visitors who aren't signed in to the sign-in page, then back afterwards. */
export const authGuard: CanActivateFn = (_route, state) =>
  inject(AuthStore).signedIn() ||
  inject(Router).createUrlTree(['/sign-in'], {
    queryParams: { redirect: state.url },
  });
