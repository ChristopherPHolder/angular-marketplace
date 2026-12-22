import { Service, inject } from '@angular/core';
import { Session } from '@marketplace/core/session/util';

/**
 * Whether the current person may see or do something. Only decides what we show:
 * the backend checks again before anything happens.
 */
@Service()
export class Permissions {
  private readonly session = inject(Session);

  /** Reactive when read in a template or `computed()`. */
  can(permission: string): boolean {
    return this.session.user()?.permissions.includes(permission) ?? false;
  }
}
