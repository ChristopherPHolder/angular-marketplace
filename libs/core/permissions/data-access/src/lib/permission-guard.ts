import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { Permissions } from '@marketplace/core/permissions/util';
import { redirectToSignIn } from '@marketplace/core/session/data-access';
import { Session } from '@marketplace/core/session/util';

/**
 * `canMatch: [permissionGuard('selling.sales.view')]`
 *
 * Without the permission the route doesn't exist: its code isn't downloaded and
 * the router looks on, which ends at "not found". Visitors sign in first,
 * because they may turn out to have it.
 */
export function permissionGuard(permission: string): CanMatchFn {
  return () => {
    if (inject(Permissions).can(permission)) return true;
    return inject(Session).isSignedIn() ? false : redirectToSignIn();
  };
}
