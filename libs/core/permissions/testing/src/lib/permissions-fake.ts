import {
  EnvironmentProviders,
  Service,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
  signal,
} from '@angular/core';
import { Permissions } from '@marketplace/core/permissions/util';

/**
 * For tests that care about what may be done, not about who is doing it.
 * When somebody has to be signed in too, use `provideSignedInUser()` instead.
 */
@Service({ autoProvided: false })
export class PermissionsFake extends Permissions {
  private readonly allowed = signal<ReadonlySet<string>>(new Set());

  override can(permission: string): boolean {
    return this.allowed().has(permission);
  }

  /** Replaces what was allowed before. */
  allowOnly(...permissions: readonly string[]): void {
    this.allowed.set(new Set(permissions));
  }
}

/** `providePermissionsFake('order.refund')` allows that and nothing else. */
export function providePermissionsFake(
  ...permissions: readonly string[]
): EnvironmentProviders {
  return makeEnvironmentProviders([
    PermissionsFake,
    { provide: Permissions, useExisting: PermissionsFake },
    provideEnvironmentInitializer(() =>
      inject(PermissionsFake).allowOnly(...permissions),
    ),
  ]);
}
